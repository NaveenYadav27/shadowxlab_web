// SHADOWXLAB - NOC CLI Simulator
// Interactive Cisco IOS-style CLI for NOC operations

import { NetworkDevice, CLISession, CLICommand } from './types';

// ============================================================================
// COMMAND REGISTRY
// ============================================================================

const formatTable = (headers: string[], rows: string[][]): string => {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map(r => (r[i] || '').length)));
  const sep = widths.map(w => '-'.repeat(w)).join('--');
  const formatRow = (row: string[]) => row.map((cell, i) => (cell || '').padEnd(widths[i])).join('  ');
  return [formatRow(headers), sep, ...rows.map(formatRow)].join('\n');
};

export const executeCommand = (
  input: string,
  session: CLISession,
  devices: NetworkDevice[]
): { output: string; newSession: CLISession } => {
  const device = devices.find(d => d.id === session.currentDevice);
  if (!device) return { output: '% No device selected', newSession: session };

  const cmd = input.trim().toLowerCase();
  const parts = cmd.split(/\s+/);
  const newSession = { ...session };

  // Mode-based prompt
  const hostname = device.hostname;

  // --- Navigation commands ---
  if (cmd === 'enable' || cmd === 'en') {
    newSession.mode = 'privileged';
    return { output: '', newSession };
  }
  if (cmd === 'configure terminal' || cmd === 'conf t') {
    if (session.mode !== 'privileged') return { output: '% Must be in privileged exec mode', newSession };
    newSession.mode = 'config';
    return { output: 'Enter configuration commands, one per line. End with CNTL/Z.', newSession };
  }
  if (cmd === 'exit' || cmd === 'end') {
    if (session.mode === 'config-if' || session.mode === 'config-router') newSession.mode = 'config';
    else if (session.mode === 'config') newSession.mode = 'privileged';
    else if (session.mode === 'privileged') newSession.mode = 'user';
    return { output: '', newSession };
  }
  if (cmd === '?') {
    return { output: getHelp(session.mode), newSession };
  }

  // --- Show commands ---
  if (cmd === 'show ip interface brief' || cmd === 'sh ip int br' || cmd === 'sh ip int brief') {
    const headers = ['Interface', 'IP-Address', 'OK?', 'Method', 'Status', 'Protocol'];
    const rows = device.interfaces.map(i => [
      i.name, i.ipAddress || 'unassigned', 'YES', 'manual',
      i.status === 'up' ? 'up' : i.status === 'administratively_down' ? 'administratively down' : i.status,
      i.status === 'up' ? 'up' : 'down'
    ]);
    return { output: formatTable(headers, rows), newSession };
  }

  if (cmd === 'show interfaces' || cmd === 'sh int') {
    const lines = device.interfaces.map(i => [
      `${i.name} is ${i.status === 'up' ? 'up' : i.status}, line protocol is ${i.status === 'up' ? 'up' : 'down'}`,
      `  Description: ${i.description}`,
      `  Internet address is ${i.ipAddress}/${i.subnetMask}`,
      `  MTU 1500 bytes, BW ${i.speed}, DLY 10 usec`,
      `     ${i.inPackets} packets input, ${i.inErrors} input errors`,
      `     ${i.outPackets} packets output, ${i.outErrors} output errors`,
      i.trunkMode ? `  Switchport mode: ${i.trunkMode}` : '',
      i.vlan ? `  Access VLAN: ${i.vlan}` : '',
    ].filter(Boolean).join('\n')).join('\n\n');
    return { output: lines, newSession };
  }

  if (cmd.startsWith('show interface ') || cmd.startsWith('sh int ')) {
    const ifName = input.trim().replace(/^(show interface|sh int)\s+/i, '');
    const iface = device.interfaces.find(i => 
      i.name.toLowerCase().includes(ifName.toLowerCase()) ||
      i.name.toLowerCase().replace(/gigabitethernet/g, 'gi').includes(ifName.toLowerCase())
    );
    if (!iface) return { output: `% Invalid interface: ${ifName}`, newSession };
    const lines = [
      `${iface.name} is ${iface.status === 'up' ? 'up' : iface.status}, line protocol is ${iface.status === 'up' ? 'up' : 'down'}`,
      `  Description: ${iface.description}`,
      `  Internet address is ${iface.ipAddress}/${iface.subnetMask}`,
      `  MTU 1500 bytes, BW ${iface.speed}`,
      `  Input: ${iface.inPackets} packets, ${iface.inErrors} errors, 0 CRC`,
      `  Output: ${iface.outPackets} packets, ${iface.outErrors} errors`,
      iface.trunkMode ? `  Switchport: ${iface.trunkMode}` : '',
      iface.vlan !== undefined ? `  Access VLAN: ${iface.vlan}` : '',
    ].filter(Boolean);
    return { output: lines.join('\n'), newSession };
  }

  if (cmd === 'show vlan brief' || cmd === 'sh vlan br') {
    if (device.vlans.length === 0) return { output: '% VLAN information not available on this device', newSession };
    const headers = ['VLAN', 'Name', 'Status', 'Ports'];
    const rows = device.vlans.map(v => [String(v.id), v.name, v.status, v.ports.join(', ') || '(none)']);
    return { output: formatTable(headers, rows), newSession };
  }

  if (cmd === 'show ip route' || cmd === 'sh ip route') {
    if (device.routingTable.length === 0) return { output: '% No routing table on this device', newSession };
    const lines = [
      `Codes: C - connected, S - static, O - OSPF, O E2 - OSPF external type 2`,
      `       * - candidate default`,
      ``,
      `Gateway of last resort is ${device.routingTable.find(r => r.network === '0.0.0.0')?.nextHop || 'not set'}`,
      ``,
      ...device.routingTable.map(r => {
        const code = r.protocol === 'connected' ? 'C' : r.protocol === 'static' ? 'S' : r.protocol === 'OSPF' ? 'O' : r.protocol === 'OSPF E2' ? 'O*E2' : r.protocol;
        const nh = r.nextHop === '0.0.0.0' ? 'is directly connected' : `via ${r.nextHop}`;
        return `${code.padEnd(6)} ${r.network}/${r.mask} [${r.ad}/${r.metric}] ${nh}, ${r.interface}`;
      }),
    ];
    return { output: lines.join('\n'), newSession };
  }

  if (cmd === 'show ip ospf neighbor' || cmd === 'sh ip ospf nei') {
    if (device.ospfNeighbors.length === 0) return { output: '% No OSPF neighbors', newSession };
    const headers = ['Neighbor ID', 'Pri', 'State', 'Dead Time', 'Address', 'Interface'];
    const rows = device.ospfNeighbors.map(n => [
      n.neighborId, String(n.priority),
      `${n.state}/DR`, `00:00:${String(n.deadTimer).padStart(2, '0')}`,
      n.interface, `Area ${n.area}`
    ]);
    return { output: formatTable(headers, rows), newSession };
  }

  if (cmd === 'show mac address-table' || cmd === 'sh mac add') {
    if (device.macTable.length === 0) return { output: '% MAC address table empty', newSession };
    const headers = ['VLAN', 'MAC Address', 'Type', 'Port'];
    const rows = device.macTable.map(m => [String(m.vlan), m.mac, m.type, m.port]);
    return { output: formatTable(headers, rows), newSession };
  }

  if (cmd === 'show ip arp' || cmd === 'sh arp') {
    if (device.arpTable.length === 0) return { output: '% ARP table empty', newSession };
    const headers = ['Protocol', 'Address', 'Age (min)', 'Hardware Addr', 'Type', 'Interface'];
    const rows = device.arpTable.map(a => ['Internet', a.ipAddress, a.age, a.macAddress, 'ARPA', a.interface]);
    return { output: formatTable(headers, rows), newSession };
  }

  if (cmd === 'show access-lists' || cmd === 'sh access-list' || cmd === 'sh acl') {
    if (device.acls.length === 0) return { output: '% No access lists configured', newSession };
    const lines = device.acls.map(a =>
      `  ${a.id} ${a.action} ${a.protocol} ${a.source} ${a.destination}${a.port ? ' ' + a.port : ''} (${a.hitCount} matches) — ${a.description}`
    );
    return { output: `Extended IP access list:\n${lines.join('\n')}`, newSession };
  }

  if (cmd === 'show running-config' || cmd === 'sh run') {
    if (session.mode === 'user') return { output: '% Must be in privileged exec mode', newSession };
    return { output: `! Running configuration:\n!\n${device.runningConfig.join('\n')}`, newSession };
  }

  if (cmd === 'show spanning-tree' || cmd === 'sh span') {
    if (device.vlans.length === 0) return { output: '% STP not applicable on this device', newSession };
    const lines = device.vlans.filter(v => v.id !== 1 && v.id !== 99).map(v => [
      `VLAN${String(v.id).padStart(4, '0')}`,
      `  Spanning tree enabled protocol rstp`,
      `  Root ID    Priority    ${v.id + 32768}`,
      `             Address     ${device.id === 'HQ-L3-SW' ? 'aa:bb:cc:l3:00:01' : 'aa:bb:cc:aa:01:01'}`,
      `  Bridge ID  Priority    ${v.id + 32768}`,
      `             Address     ${device.macTable[0]?.mac || 'unknown'}`,
    ].join('\n')).join('\n\n');
    return { output: lines || '% No VLANs with STP', newSession };
  }

  if (cmd === 'show ip dhcp pool' || cmd === 'sh ip dhcp pool') {
    if (!device.dhcpPool) return { output: '% No DHCP pools configured', newSession };
    const p = device.dhcpPool;
    return {
      output: [
        `Pool ${p.poolName}:`,
        `  Network: ${p.network}`,
        `  Default Gateway: ${p.defaultGateway}`,
        `  DNS Server: ${p.dnsServer}`,
        `  Lease: ${p.leaseTime}`,
        `  Active Leases: ${p.activeLeases}`,
        `  Conflicts: ${p.conflicts}`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd === 'show ip dhcp binding' || cmd === 'sh ip dhcp bind') {
    if (!device.dhcpPool) return { output: '% No DHCP bindings', newSession };
    return {
      output: `IP address       Client-ID        Lease expiration       Type\n${Array.from({length: Math.min(device.dhcpPool.activeLeases, 10)}, (_, i) => 
        `10.10.10.${100+i}    aa:bb:cc:10:${String(i).padStart(2,'0')}:01    ${new Date(Date.now() + (i+1)*3600000).toLocaleString()}    Automatic`
      ).join('\n')}\n... (${device.dhcpPool.activeLeases} total bindings)`,
      newSession,
    };
  }

  if (cmd === 'show ntp status' || cmd === 'sh ntp stat') {
    if (!device.ntpStatus) return { output: '% NTP not configured', newSession };
    const n = device.ntpStatus;
    return {
      output: [
        `Clock is ${n.synced ? 'synchronized' : 'unsynchronized'}, stratum ${n.stratum}`,
        `Reference is ${n.server}`,
        `Clock offset is ${n.offset}`,
        `Root delay is 15.23 msec, root dispersion is 22.45 msec`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd === 'show processes cpu' || cmd === 'sh proc cpu') {
    return {
      output: [
        `CPU utilization for five seconds: ${device.cpuUsage}%/2%; one minute: ${Math.max(device.cpuUsage-5, 5)}%; five minutes: ${Math.max(device.cpuUsage-8, 3)}%`,
        `PID  Runtime(ms)  Invoked  uSecs  5Sec  1Min  5Min  TTY  Process`,
        `  1     234500    891234     263   4.2%  3.8%  3.5%    0  OSPF Router`,
        `  2     120300    445678     270   2.1%  1.9%  1.7%    0  IP Input`,
        `  3      89200    334567     267   1.5%  1.2%  1.0%    0  ARP Input`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd === 'show version' || cmd === 'sh ver') {
    return {
      output: [
        `${device.model}, Version ${device.iosVersion}`,
        `Hostname: ${device.hostname}`,
        `Uptime: ${device.uptime}`,
        `System memory: ${device.memoryUsage}% used`,
        `CPU: ${device.cpuUsage}% utilization`,
        `Location: ${device.location.replace('_', ' ').toUpperCase()}`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd === 'show interfaces trunk' || cmd === 'sh int trunk') {
    const trunks = device.interfaces.filter(i => i.trunkMode === 'trunk');
    if (trunks.length === 0) return { output: '% No trunk interfaces', newSession };
    const headers = ['Port', 'Mode', 'Encapsulation', 'Status', 'Native VLAN'];
    const rows = trunks.map(t => [t.name, 'on', '802.1q', t.status, '99']);
    return { output: formatTable(headers, rows), newSession };
  }

  if (cmd.startsWith('show port-security') || cmd.startsWith('sh port-sec')) {
    const ifMatch = cmd.match(/interface\s+(\S+)/i);
    if (ifMatch) {
      return {
        output: [
          `Port Security              : Enabled`,
          `Port Status                : Secure-shutdown`,
          `Violation Mode             : Shutdown`,
          `Maximum MAC Addresses      : 2`,
          `Total MAC Addresses        : 3`,
          `Configured MAC Addresses   : 0`,
          `Sticky MAC Addresses       : 0`,
          `Last Source Address:Vlan   : ff:ff:ff:00:00:01:10`,
          `Security Violation Count   : 1`,
        ].join('\n'),
        newSession,
      };
    }
    return {
      output: [
        `Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action`,
        `Gi1/0/12     2              3            1                  Shutdown`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd === 'show login failures' || cmd === 'sh login fail') {
    return {
      output: [
        `Information about login failure's with the device`,
        `Username   Source    Failures  Last failure time`,
        `admin      185.143.223.55   312     ${new Date().toLocaleString()}`,
        `root       185.143.223.55   211     ${new Date().toLocaleString()}`,
        `cisco      185.143.223.55    42     ${new Date(Date.now()-300000).toLocaleString()}`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd === 'show crypto isakmp sa' || cmd === 'sh crypto isa sa') {
    return {
      output: [
        `IPv4 Crypto ISAKMP SA`,
        `dst             src             state          conn-id status`,
        `10.0.4.1        203.0.113.2     MM_NO_STATE          1 ACTIVE (FAILED)`,
      ].join('\n'),
      newSession,
    };
  }

  // --- Operational commands ---
  if (cmd.startsWith('ping ')) {
    const target = parts[1];
    // Simple reachability check based on routing table
    const reachable = device.routingTable.length > 0 || device.interfaces.some(i => i.status === 'up');
    if (reachable) {
      return {
        output: [
          `Type escape sequence to abort.`,
          `Sending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:`,
          `!!!!!`,
          `Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms`,
        ].join('\n'),
        newSession,
      };
    }
    return {
      output: [
        `Type escape sequence to abort.`,
        `Sending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:`,
        `.....`,
        `Success rate is 0 percent (0/5)`,
      ].join('\n'),
      newSession,
    };
  }

  if (cmd.startsWith('traceroute ') || cmd.startsWith('trace ')) {
    const target = parts[1] || parts[0];
    return {
      output: [
        `Type escape sequence to abort.`,
        `Tracing the route to ${target}`,
        `VRF info: (vrf in name/id, vrf out name/id)`,
        `  1 ${device.interfaces[0]?.ipAddress || '10.0.0.1'} 1 msec 1 msec 1 msec`,
        `  2 10.0.0.1 2 msec 2 msec 3 msec`,
        `  3 203.0.113.1 4 msec 5 msec 4 msec`,
        `  4 ${target} 6 msec 7 msec 6 msec`,
      ].join('\n'),
      newSession,
    };
  }

  // --- Config mode commands (simplified acknowledgment) ---
  if (session.mode === 'config' || session.mode === 'config-if' || session.mode === 'config-router') {
    if (cmd.startsWith('interface ') || cmd.startsWith('int ')) {
      newSession.mode = 'config-if';
      newSession.currentInterface = parts.slice(1).join(' ');
      return { output: '', newSession };
    }
    if (cmd.startsWith('router ')) {
      newSession.mode = 'config-router';
      return { output: '', newSession };
    }
    // Accept any config command
    return { output: `[Applied] ${input.trim()}`, newSession };
  }

  // --- Unknown command ---
  return { output: `% Unrecognized command: "${input.trim()}".\nType '?' for available commands.`, newSession };
};

const getHelp = (mode: string): string => {
  if (mode === 'user') {
    return [
      'Available commands:',
      '  enable           Enter privileged EXEC mode',
      '  show             Show running system information',
      '  ping             Send echo messages',
      '  traceroute       Trace route to destination',
      '  exit             Exit current mode',
    ].join('\n');
  }
  if (mode === 'privileged') {
    return [
      'Available commands:',
      '  show ip interface brief    Interface summary',
      '  show interfaces            Detailed interface info',
      '  show ip route              IP routing table',
      '  show ip ospf neighbor      OSPF neighbor table',
      '  show vlan brief            VLAN summary',
      '  show mac address-table     MAC address table',
      '  show ip arp                ARP table',
      '  show access-lists          Access control lists',
      '  show running-config        Running configuration',
      '  show spanning-tree         STP information',
      '  show ip dhcp pool          DHCP pool status',
      '  show ip dhcp binding       DHCP bindings',
      '  show ntp status            NTP synchronization',
      '  show processes cpu         CPU utilization',
      '  show version               System information',
      '  show interfaces trunk      Trunk interfaces',
      '  show port-security         Port security status',
      '  show login failures        Login failure history',
      '  show crypto isakmp sa      IPSec SA status',
      '  configure terminal         Enter config mode',
      '  ping <ip>                  Ping host',
      '  traceroute <ip>            Trace route',
      '  exit                       Return to user mode',
    ].join('\n');
  }
  return [
    'Configuration commands:',
    '  interface <name>     Enter interface config',
    '  router ospf <id>     Enter OSPF router config',
    '  ip route ...         Configure static route',
    '  access-list ...      Configure ACL',
    '  exit                 Return to previous mode',
    '  end                  Return to privileged EXEC',
  ].join('\n');
};

export const getPrompt = (session: CLISession, devices: NetworkDevice[]): string => {
  const device = devices.find(d => d.id === session.currentDevice);
  const hostname = device?.hostname || 'Router';
  switch (session.mode) {
    case 'user': return `${hostname}>`;
    case 'privileged': return `${hostname}#`;
    case 'config': return `${hostname}(config)#`;
    case 'config-if': return `${hostname}(config-if)#`;
    case 'config-router': return `${hostname}(config-router)#`;
    default: return `${hostname}#`;
  }
};

export const createInitialSession = (deviceId: string): CLISession => ({
  currentDevice: deviceId,
  mode: 'privileged',
  history: [],
});
