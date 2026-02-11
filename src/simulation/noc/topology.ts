// SHADOWXLAB - Enterprise Network Topology
// HQ + 3 Branch Offices — CCNA 200-301 aligned
// Core: OSPF, VLANs, DHCP, DNS, NTP, ACLs, STP, Trunks

import { NetworkDevice } from './types';

const now = new Date();

export const createTopology = (): NetworkDevice[] => [
  // ============================================================================
  // ISP
  // ============================================================================
  {
    id: 'ISP-RTR', hostname: 'ISP-EDGE-01', type: 'isp_router', location: 'isp',
    model: 'Cisco ISR 4451', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 12, memoryUsage: 34, uptime: '182 days, 4 hours, 12 minutes',
    interfaces: [
      { name: 'GigabitEthernet0/0', ipAddress: '203.0.113.1', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 892341, outPackets: 891002, description: 'To HQ-CORE-RTR' },
      { name: 'GigabitEthernet0/1', ipAddress: '198.51.100.1', subnetMask: '255.255.255.0', status: 'up', speed: '10 Gbps', inErrors: 0, outErrors: 0, inPackets: 9200000, outPackets: 8800000, description: 'ISP Backbone' },
    ],
    ospfNeighbors: [{ neighborId: '1.1.1.1', state: 'full', interface: 'GigabitEthernet0/0', area: 0, deadTimer: 32, priority: 1 }],
    vlans: [], acls: [], runningConfig: ['router ospf 1', ' network 203.0.113.0 0.0.0.3 area 0', ' default-information originate'],
    macTable: [], arpTable: [{ ipAddress: '203.0.113.2', macAddress: 'aa:bb:cc:00:01:01', interface: 'Gi0/0', age: '2m' }],
    routingTable: [
      { network: '0.0.0.0', mask: '0.0.0.0', nextHop: '198.51.100.254', interface: 'Gi0/1', protocol: 'static', metric: 0, ad: 1 },
      { network: '10.0.0.0', mask: '255.0.0.0', nextHop: '203.0.113.2', interface: 'Gi0/0', protocol: 'OSPF', metric: 2, ad: 110 },
    ],
  },

  // ============================================================================
  // HQ — CORE ROUTER
  // ============================================================================
  {
    id: 'HQ-CORE-RTR', hostname: 'HQ-CORE-RTR-01', type: 'router', location: 'hq',
    model: 'Cisco ISR 4331', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 28, memoryUsage: 52, uptime: '45 days, 8 hours, 33 minutes',
    interfaces: [
      { name: 'GigabitEthernet0/0/0', ipAddress: '203.0.113.2', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 891002, outPackets: 892341, description: 'To ISP' },
      { name: 'GigabitEthernet0/0/1', ipAddress: '10.0.0.1', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 2340000, outPackets: 2320000, description: 'To HQ-L3-SW' },
      { name: 'GigabitEthernet0/0/2', ipAddress: '10.0.1.1', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 450000, outPackets: 440000, description: 'To Branch1 WAN' },
      { name: 'GigabitEthernet0/0/3', ipAddress: '10.0.2.1', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 380000, outPackets: 370000, description: 'To Branch2 WAN' },
      { name: 'Serial0/1/0', ipAddress: '10.0.3.1', subnetMask: '255.255.255.252', status: 'up', speed: '100 Mbps', inErrors: 3, outErrors: 1, inPackets: 120000, outPackets: 118000, description: 'To Branch3 WAN (backup)' },
    ],
    ospfNeighbors: [
      { neighborId: '203.0.113.1', state: 'full', interface: 'GigabitEthernet0/0/0', area: 0, deadTimer: 35, priority: 1 },
      { neighborId: '10.0.0.2', state: 'full', interface: 'GigabitEthernet0/0/1', area: 0, deadTimer: 38, priority: 1 },
      { neighborId: '10.0.1.2', state: 'full', interface: 'GigabitEthernet0/0/2', area: 1, deadTimer: 33, priority: 1 },
      { neighborId: '10.0.2.2', state: 'full', interface: 'GigabitEthernet0/0/3', area: 2, deadTimer: 36, priority: 1 },
      { neighborId: '10.0.3.2', state: 'full', interface: 'Serial0/1/0', area: 3, deadTimer: 30, priority: 1 },
    ],
    vlans: [], 
    acls: [
      { id: 100, action: 'permit', protocol: 'tcp', source: '10.10.0.0 0.0.255.255', destination: 'any', port: 'eq 443', hitCount: 45200, description: 'Allow HTTPS from internal' },
      { id: 100, action: 'permit', protocol: 'tcp', source: '10.10.0.0 0.0.255.255', destination: 'any', port: 'eq 80', hitCount: 12300, description: 'Allow HTTP from internal' },
      { id: 100, action: 'deny', protocol: 'ip', source: 'any', destination: 'any', hitCount: 8920, description: 'Deny all other' },
    ],
    runningConfig: [
      'hostname HQ-CORE-RTR-01',
      'ip dhcp excluded-address 10.10.10.1 10.10.10.10',
      'ip dhcp pool VLAN10-DATA',
      ' network 10.10.10.0 255.255.255.0',
      ' default-router 10.10.10.1',
      ' dns-server 10.10.50.10',
      ' lease 8',
      'ip dhcp pool VLAN20-VOICE',
      ' network 10.10.20.0 255.255.255.0',
      ' default-router 10.10.20.1',
      ' dns-server 10.10.50.10',
      ' option 150 ip 10.10.20.1',
      'router ospf 1',
      ' router-id 1.1.1.1',
      ' network 10.0.0.0 0.0.0.3 area 0',
      ' network 10.0.1.0 0.0.0.3 area 1',
      ' network 10.0.2.0 0.0.0.3 area 2',
      ' network 10.0.3.0 0.0.0.3 area 3',
      ' network 203.0.113.0 0.0.0.3 area 0',
      ' default-information originate',
      'ip access-list extended OUTSIDE_IN',
      ' permit tcp any host 203.0.113.2 eq 443',
      ' deny ip any any log',
      'ntp server 10.10.50.10',
      'ip name-server 10.10.50.10',
    ],
    macTable: [],
    arpTable: [
      { ipAddress: '10.0.0.2', macAddress: 'aa:bb:cc:10:00:02', interface: 'Gi0/0/1', age: '5m' },
      { ipAddress: '203.0.113.1', macAddress: 'aa:bb:cc:00:01:01', interface: 'Gi0/0/0', age: '1m' },
    ],
    routingTable: [
      { network: '0.0.0.0', mask: '0.0.0.0', nextHop: '203.0.113.1', interface: 'Gi0/0/0', protocol: 'OSPF E2', metric: 1, ad: 110 },
      { network: '10.0.0.0', mask: '255.255.255.252', nextHop: '0.0.0.0', interface: 'Gi0/0/1', protocol: 'connected', metric: 0, ad: 0 },
      { network: '10.10.10.0', mask: '255.255.255.0', nextHop: '10.0.0.2', interface: 'Gi0/0/1', protocol: 'OSPF', metric: 2, ad: 110 },
      { network: '10.10.20.0', mask: '255.255.255.0', nextHop: '10.0.0.2', interface: 'Gi0/0/1', protocol: 'OSPF', metric: 2, ad: 110 },
      { network: '10.10.30.0', mask: '255.255.255.0', nextHop: '10.0.0.2', interface: 'Gi0/0/1', protocol: 'OSPF', metric: 2, ad: 110 },
      { network: '10.10.50.0', mask: '255.255.255.0', nextHop: '10.0.0.2', interface: 'Gi0/0/1', protocol: 'OSPF', metric: 2, ad: 110 },
      { network: '10.20.10.0', mask: '255.255.255.0', nextHop: '10.0.1.2', interface: 'Gi0/0/2', protocol: 'OSPF', metric: 3, ad: 110 },
      { network: '10.30.10.0', mask: '255.255.255.0', nextHop: '10.0.2.2', interface: 'Gi0/0/3', protocol: 'OSPF', metric: 3, ad: 110 },
      { network: '10.40.10.0', mask: '255.255.255.0', nextHop: '10.0.3.2', interface: 'Se0/1/0', protocol: 'OSPF', metric: 4, ad: 110 },
    ],
    dhcpPool: { poolName: 'VLAN10-DATA', network: '10.10.10.0/24', defaultGateway: '10.10.10.1', dnsServer: '10.10.50.10', leaseTime: '8 days', activeLeases: 87, conflicts: 0 },
    ntpStatus: { server: '10.10.50.10', stratum: 2, synced: true, offset: '+0.003s' },
  },

  // ============================================================================
  // HQ — L3 SWITCH (Core Distribution)
  // ============================================================================
  {
    id: 'HQ-L3-SW', hostname: 'HQ-L3-DIST-01', type: 'l3_switch', location: 'hq',
    model: 'Cisco Catalyst 9300', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 35, memoryUsage: 48, uptime: '45 days, 8 hours, 30 minutes',
    interfaces: [
      { name: 'GigabitEthernet1/0/1', ipAddress: '10.0.0.2', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 2320000, outPackets: 2340000, description: 'Uplink to HQ-CORE-RTR' },
      { name: 'GigabitEthernet1/0/2', ipAddress: 'trunk', subnetMask: '', status: 'up', speed: '1 Gbps', trunkMode: 'trunk', inErrors: 0, outErrors: 0, inPackets: 1890000, outPackets: 1870000, description: 'Trunk to HQ-ACC-SW1' },
      { name: 'GigabitEthernet1/0/3', ipAddress: 'trunk', subnetMask: '', status: 'up', speed: '1 Gbps', trunkMode: 'trunk', inErrors: 0, outErrors: 0, inPackets: 920000, outPackets: 910000, description: 'Trunk to HQ-ACC-SW2' },
      { name: 'Vlan10', ipAddress: '10.10.10.1', subnetMask: '255.255.255.0', status: 'up', speed: 'virtual', vlan: 10, inErrors: 0, outErrors: 0, inPackets: 0, outPackets: 0, description: 'VLAN 10 — Data' },
      { name: 'Vlan20', ipAddress: '10.10.20.1', subnetMask: '255.255.255.0', status: 'up', speed: 'virtual', vlan: 20, inErrors: 0, outErrors: 0, inPackets: 0, outPackets: 0, description: 'VLAN 20 — Voice' },
      { name: 'Vlan30', ipAddress: '10.10.30.1', subnetMask: '255.255.255.0', status: 'up', speed: 'virtual', vlan: 30, inErrors: 0, outErrors: 0, inPackets: 0, outPackets: 0, description: 'VLAN 30 — Management' },
      { name: 'Vlan50', ipAddress: '10.10.50.1', subnetMask: '255.255.255.0', status: 'up', speed: 'virtual', vlan: 50, inErrors: 0, outErrors: 0, inPackets: 0, outPackets: 0, description: 'VLAN 50 — Servers' },
      { name: 'Vlan99', ipAddress: '10.10.99.1', subnetMask: '255.255.255.0', status: 'up', speed: 'virtual', vlan: 99, inErrors: 0, outErrors: 0, inPackets: 0, outPackets: 0, description: 'VLAN 99 — Native/Unused' },
    ],
    ospfNeighbors: [{ neighborId: '1.1.1.1', state: 'full', interface: 'GigabitEthernet1/0/1', area: 0, deadTimer: 36, priority: 1 }],
    vlans: [
      { id: 1, name: 'default', status: 'active', ports: [] },
      { id: 10, name: 'DATA', status: 'active', ports: ['Gi1/0/10-20'] },
      { id: 20, name: 'VOICE', status: 'active', ports: ['Gi1/0/10-20'] },
      { id: 30, name: 'MGMT', status: 'active', ports: ['Gi1/0/24'] },
      { id: 50, name: 'SERVERS', status: 'active', ports: ['Gi1/0/21-23'] },
      { id: 99, name: 'NATIVE', status: 'active', ports: [] },
    ],
    acls: [],
    runningConfig: [
      'hostname HQ-L3-DIST-01', 'ip routing',
      'vlan 10', ' name DATA', 'vlan 20', ' name VOICE', 'vlan 30', ' name MGMT', 'vlan 50', ' name SERVERS', 'vlan 99', ' name NATIVE',
      'interface Vlan10', ' ip address 10.10.10.1 255.255.255.0', ' ip helper-address 10.10.50.10',
      'interface Vlan20', ' ip address 10.10.20.1 255.255.255.0',
      'interface Vlan30', ' ip address 10.10.30.1 255.255.255.0',
      'interface Vlan50', ' ip address 10.10.50.1 255.255.255.0',
      'spanning-tree mode rapid-pvst',
      'spanning-tree vlan 10,20,30,50 root primary',
      'router ospf 1', ' router-id 2.2.2.2', ' network 10.0.0.0 0.0.0.3 area 0', ' network 10.10.0.0 0.0.255.255 area 0',
    ],
    macTable: [
      { mac: 'aa:bb:cc:10:10:01', vlan: 10, port: 'Gi1/0/10', type: 'dynamic' },
      { mac: 'aa:bb:cc:10:10:02', vlan: 10, port: 'Gi1/0/11', type: 'dynamic' },
      { mac: 'aa:bb:cc:20:10:01', vlan: 20, port: 'Gi1/0/10', type: 'dynamic' },
      { mac: 'aa:bb:cc:50:10:01', vlan: 50, port: 'Gi1/0/21', type: 'dynamic' },
    ],
    arpTable: [
      { ipAddress: '10.10.10.100', macAddress: 'aa:bb:cc:10:10:01', interface: 'Vlan10', age: '3m' },
      { ipAddress: '10.10.50.10', macAddress: 'aa:bb:cc:50:10:01', interface: 'Vlan50', age: '1m' },
    ],
    routingTable: [
      { network: '10.10.10.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Vlan10', protocol: 'connected', metric: 0, ad: 0 },
      { network: '10.10.20.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Vlan20', protocol: 'connected', metric: 0, ad: 0 },
      { network: '10.10.30.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Vlan30', protocol: 'connected', metric: 0, ad: 0 },
      { network: '10.10.50.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Vlan50', protocol: 'connected', metric: 0, ad: 0 },
      { network: '0.0.0.0', mask: '0.0.0.0', nextHop: '10.0.0.1', interface: 'Gi1/0/1', protocol: 'OSPF E2', metric: 1, ad: 110 },
    ],
  },

  // ============================================================================
  // HQ — ACCESS SWITCHES
  // ============================================================================
  {
    id: 'HQ-ACC-SW1', hostname: 'HQ-ACCESS-SW-01', type: 'l2_switch', location: 'hq',
    model: 'Cisco Catalyst 9200', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 18, memoryUsage: 32, uptime: '45 days, 8 hours, 28 minutes',
    interfaces: [
      { name: 'GigabitEthernet1/0/1', ipAddress: 'trunk', subnetMask: '', status: 'up', speed: '1 Gbps', trunkMode: 'trunk', inErrors: 0, outErrors: 0, inPackets: 1870000, outPackets: 1890000, description: 'Uplink to L3-DIST' },
      { name: 'GigabitEthernet1/0/10', ipAddress: '', subnetMask: '', status: 'up', speed: '1 Gbps', trunkMode: 'access', vlan: 10, inErrors: 0, outErrors: 0, inPackets: 230000, outPackets: 225000, description: 'User PC - Finance' },
      { name: 'GigabitEthernet1/0/11', ipAddress: '', subnetMask: '', status: 'up', speed: '1 Gbps', trunkMode: 'access', vlan: 10, inErrors: 0, outErrors: 0, inPackets: 180000, outPackets: 175000, description: 'User PC - HR' },
      { name: 'GigabitEthernet1/0/12', ipAddress: '', subnetMask: '', status: 'err-disabled', speed: '1 Gbps', trunkMode: 'access', vlan: 10, inErrors: 452, outErrors: 0, inPackets: 5000, outPackets: 0, description: 'User PC — Port Security Violation' },
    ],
    ospfNeighbors: [],
    vlans: [
      { id: 10, name: 'DATA', status: 'active', ports: ['Gi1/0/10-20'] },
      { id: 20, name: 'VOICE', status: 'active', ports: ['Gi1/0/10-20'] },
      { id: 99, name: 'NATIVE', status: 'active', ports: [] },
    ],
    acls: [],
    runningConfig: [
      'hostname HQ-ACCESS-SW-01',
      'interface GigabitEthernet1/0/1', ' switchport mode trunk', ' switchport trunk native vlan 99', ' switchport trunk allowed vlan 10,20,30,50,99',
      'interface range GigabitEthernet1/0/10-20', ' switchport mode access', ' switchport access vlan 10', ' switchport voice vlan 20',
      ' switchport port-security', ' switchport port-security maximum 2', ' switchport port-security violation shutdown',
      'spanning-tree portfast default', 'spanning-tree bpduguard enable',
    ],
    macTable: [
      { mac: 'aa:bb:cc:10:10:01', vlan: 10, port: 'Gi1/0/10', type: 'dynamic' },
      { mac: 'aa:bb:cc:10:10:02', vlan: 10, port: 'Gi1/0/11', type: 'dynamic' },
      { mac: 'ff:ff:ff:00:00:01', vlan: 10, port: 'Gi1/0/12', type: 'dynamic' },
    ],
    arpTable: [],
    routingTable: [],
  },

  // ============================================================================
  // HQ — FIREWALL
  // ============================================================================
  {
    id: 'HQ-FW', hostname: 'HQ-FW-01', type: 'firewall', location: 'hq',
    model: 'Cisco ASA 5525-X', iosVersion: '9.18.2', status: 'up',
    cpuUsage: 22, memoryUsage: 45, uptime: '90 days, 2 hours, 15 minutes',
    interfaces: [
      { name: 'GigabitEthernet0/0', ipAddress: '10.10.50.2', subnetMask: '255.255.255.0', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 3200000, outPackets: 3100000, description: 'Inside — Server VLAN' },
      { name: 'GigabitEthernet0/1', ipAddress: '172.16.0.1', subnetMask: '255.255.255.0', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 120000, outPackets: 115000, description: 'DMZ' },
    ],
    ospfNeighbors: [], vlans: [],
    acls: [
      { id: 1, action: 'permit', protocol: 'tcp', source: 'inside', destination: 'outside', port: 'eq 443', hitCount: 892000, description: 'Allow HTTPS out' },
      { id: 2, action: 'permit', protocol: 'tcp', source: 'inside', destination: 'outside', port: 'eq 53', hitCount: 340000, description: 'Allow DNS out' },
      { id: 3, action: 'permit', protocol: 'udp', source: 'inside', destination: 'outside', port: 'eq 53', hitCount: 280000, description: 'Allow DNS UDP out' },
      { id: 4, action: 'deny', protocol: 'tcp', source: 'outside', destination: 'inside', port: 'eq 22', hitCount: 14500, description: 'Block SSH from outside' },
      { id: 5, action: 'deny', protocol: 'ip', source: 'any', destination: 'any', hitCount: 67000, description: 'Implicit deny' },
    ],
    runningConfig: ['hostname HQ-FW-01', 'access-list OUTSIDE_IN extended deny tcp any any eq 22 log', 'access-list OUTSIDE_IN extended permit tcp any host 172.16.0.10 eq 443'],
    macTable: [], arpTable: [], routingTable: [],
  },

  // ============================================================================
  // HQ — WIRELESS CONTROLLER
  // ============================================================================
  {
    id: 'HQ-WLC', hostname: 'HQ-WLC-01', type: 'wireless_controller', location: 'hq',
    model: 'Cisco 9800-CL', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 15, memoryUsage: 40, uptime: '30 days, 12 hours, 5 minutes',
    interfaces: [
      { name: 'GigabitEthernet0/0', ipAddress: '10.10.30.10', subnetMask: '255.255.255.0', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 450000, outPackets: 440000, description: 'Management' },
    ],
    ospfNeighbors: [], vlans: [],
    acls: [],
    runningConfig: ['hostname HQ-WLC-01', 'wlan CORP-SECURE 1 CORP-SECURE', ' security wpa wpa2', ' security wpa akm dot1x', 'wlan GUEST 2 GUEST', ' security open', ' client vlan 40'],
    macTable: [], arpTable: [], routingTable: [],
  },

  // ============================================================================
  // HQ — DNS/DHCP/NTP SERVER
  // ============================================================================
  {
    id: 'HQ-SRV', hostname: 'HQ-INFRA-SRV-01', type: 'server', location: 'hq',
    model: 'Dell PowerEdge R750', iosVersion: 'Ubuntu 22.04 LTS', status: 'up',
    cpuUsage: 42, memoryUsage: 68, uptime: '120 days, 6 hours, 45 minutes',
    interfaces: [
      { name: 'eth0', ipAddress: '10.10.50.10', subnetMask: '255.255.255.0', status: 'up', speed: '10 Gbps', inErrors: 0, outErrors: 0, inPackets: 8900000, outPackets: 8700000, description: 'Server VLAN' },
    ],
    ospfNeighbors: [], vlans: [], acls: [],
    runningConfig: ['# DNS: bind9 running', '# DHCP: isc-dhcp-server running', '# NTP: chrony stratum 1'],
    macTable: [], arpTable: [],
    routingTable: [{ network: '0.0.0.0', mask: '0.0.0.0', nextHop: '10.10.50.1', interface: 'eth0', protocol: 'static', metric: 0, ad: 0 }],
    ntpStatus: { server: 'pool.ntp.org', stratum: 1, synced: true, offset: '+0.001s' },
  },

  // ============================================================================
  // HQ — CLOUD EDGE
  // ============================================================================
  {
    id: 'HQ-CLOUD', hostname: 'CLOUD-GW-01', type: 'cloud_edge', location: 'cloud',
    model: 'Azure vWAN Hub', iosVersion: 'Azure Stack', status: 'up',
    cpuUsage: 8, memoryUsage: 22, uptime: '365 days, 0 hours, 0 minutes',
    interfaces: [
      { name: 'vnet0', ipAddress: '10.100.0.1', subnetMask: '255.255.0.0', status: 'up', speed: '10 Gbps', inErrors: 0, outErrors: 0, inPackets: 2200000, outPackets: 2100000, description: 'Cloud VNet' },
      { name: 'vpn0', ipAddress: '10.0.4.1', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 560000, outPackets: 550000, description: 'Site-to-Site VPN to HQ' },
    ],
    ospfNeighbors: [], vlans: [], acls: [],
    runningConfig: ['# Azure vWAN Hub', '# S2S VPN: IKEv2, AES-256', '# Connected VNets: prod-vnet, dev-vnet'],
    macTable: [], arpTable: [], routingTable: [],
  },

  // ============================================================================
  // BRANCH 1
  // ============================================================================
  {
    id: 'BR1-RTR', hostname: 'BRANCH1-RTR-01', type: 'router', location: 'branch_1',
    model: 'Cisco ISR 1111', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 20, memoryUsage: 40, uptime: '60 days, 3 hours, 12 minutes',
    interfaces: [
      { name: 'GigabitEthernet0/0/0', ipAddress: '10.0.1.2', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 440000, outPackets: 450000, description: 'WAN to HQ' },
      { name: 'GigabitEthernet0/0/1', ipAddress: '10.20.10.1', subnetMask: '255.255.255.0', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 220000, outPackets: 215000, description: 'Branch1 LAN' },
    ],
    ospfNeighbors: [{ neighborId: '1.1.1.1', state: 'full', interface: 'GigabitEthernet0/0/0', area: 1, deadTimer: 34, priority: 1 }],
    vlans: [{ id: 10, name: 'BR1-DATA', status: 'active', ports: ['Gi0/0/1'] }],
    acls: [], macTable: [], arpTable: [],
    runningConfig: ['hostname BRANCH1-RTR-01', 'router ospf 1', ' router-id 3.3.3.3', ' network 10.0.1.0 0.0.0.3 area 1', ' network 10.20.10.0 0.0.0.255 area 1'],
    routingTable: [
      { network: '10.20.10.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Gi0/0/1', protocol: 'connected', metric: 0, ad: 0 },
      { network: '0.0.0.0', mask: '0.0.0.0', nextHop: '10.0.1.1', interface: 'Gi0/0/0', protocol: 'OSPF E2', metric: 1, ad: 110 },
    ],
  },

  // ============================================================================
  // BRANCH 2
  // ============================================================================
  {
    id: 'BR2-RTR', hostname: 'BRANCH2-RTR-01', type: 'router', location: 'branch_2',
    model: 'Cisco ISR 1111', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 18, memoryUsage: 38, uptime: '55 days, 7 hours, 45 minutes',
    interfaces: [
      { name: 'GigabitEthernet0/0/0', ipAddress: '10.0.2.2', subnetMask: '255.255.255.252', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 370000, outPackets: 380000, description: 'WAN to HQ' },
      { name: 'GigabitEthernet0/0/1', ipAddress: '10.30.10.1', subnetMask: '255.255.255.0', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 180000, outPackets: 175000, description: 'Branch2 LAN' },
    ],
    ospfNeighbors: [{ neighborId: '1.1.1.1', state: 'full', interface: 'GigabitEthernet0/0/0', area: 2, deadTimer: 37, priority: 1 }],
    vlans: [{ id: 10, name: 'BR2-DATA', status: 'active', ports: ['Gi0/0/1'] }],
    acls: [], macTable: [], arpTable: [],
    runningConfig: ['hostname BRANCH2-RTR-01', 'router ospf 1', ' router-id 4.4.4.4', ' network 10.0.2.0 0.0.0.3 area 2', ' network 10.30.10.0 0.0.0.255 area 2'],
    routingTable: [
      { network: '10.30.10.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Gi0/0/1', protocol: 'connected', metric: 0, ad: 0 },
      { network: '0.0.0.0', mask: '0.0.0.0', nextHop: '10.0.2.1', interface: 'Gi0/0/0', protocol: 'OSPF E2', metric: 1, ad: 110 },
    ],
  },

  // ============================================================================
  // BRANCH 3
  // ============================================================================
  {
    id: 'BR3-RTR', hostname: 'BRANCH3-RTR-01', type: 'router', location: 'branch_3',
    model: 'Cisco ISR 1100', iosVersion: '17.6.3', status: 'up',
    cpuUsage: 15, memoryUsage: 35, uptime: '40 days, 1 hour, 22 minutes',
    interfaces: [
      { name: 'Serial0/1/0', ipAddress: '10.0.3.2', subnetMask: '255.255.255.252', status: 'up', speed: '100 Mbps', inErrors: 5, outErrors: 2, inPackets: 118000, outPackets: 120000, description: 'WAN to HQ (Serial backup)' },
      { name: 'GigabitEthernet0/0/1', ipAddress: '10.40.10.1', subnetMask: '255.255.255.0', status: 'up', speed: '1 Gbps', inErrors: 0, outErrors: 0, inPackets: 95000, outPackets: 92000, description: 'Branch3 LAN' },
    ],
    ospfNeighbors: [{ neighborId: '1.1.1.1', state: 'full', interface: 'Serial0/1/0', area: 3, deadTimer: 28, priority: 1 }],
    vlans: [{ id: 10, name: 'BR3-DATA', status: 'active', ports: ['Gi0/0/1'] }],
    acls: [], macTable: [], arpTable: [],
    runningConfig: ['hostname BRANCH3-RTR-01', 'router ospf 1', ' router-id 5.5.5.5', ' network 10.0.3.0 0.0.0.3 area 3', ' network 10.40.10.0 0.0.0.255 area 3'],
    routingTable: [
      { network: '10.40.10.0', mask: '255.255.255.0', nextHop: '0.0.0.0', interface: 'Gi0/0/1', protocol: 'connected', metric: 0, ad: 0 },
      { network: '0.0.0.0', mask: '0.0.0.0', nextHop: '10.0.3.1', interface: 'Se0/1/0', protocol: 'OSPF E2', metric: 1, ad: 110 },
    ],
  },
];
