// SHADOWXLAB — Blockchain + Cybersecurity Hybrid Course Data
// 18-module comprehensive course: blockchain fundamentals + security operations

import { Module } from './itsmCourseData';

export const blockchainCourse: Module[] = [
  // ── SECTION 1: BLOCKCHAIN FOUNDATIONS (Modules 1-4) ──
  {
    id: 'blockchain-fundamentals',
    number: 1,
    title: 'Blockchain Architecture & Foundations',
    subtitle: 'Distributed Ledger Technology from First Principles',
    description: 'Understand the core architecture of blockchain networks — cryptographic hash functions, Merkle trees, consensus mechanisms, and the immutable ledger model. Learn why blockchain was designed to solve the double-spend problem and how its architecture creates security properties.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'What is a Blockchain?',
        explanation: 'A blockchain is a distributed, append-only ledger where each block contains a cryptographic hash of the previous block, a timestamp, and transaction data. This chain structure makes retroactive modification computationally impractical without redoing all subsequent proof-of-work.',
        whyMatters: 'Security analysts must understand blockchain\'s immutability guarantees to assess threat models accurately. "Immutable" doesn\'t mean "unhackable" — it means the ledger itself resists tampering, but everything around it (wallets, bridges, smart contracts) is vulnerable.',
        commonMistakes: [
          'Assuming blockchain = cryptocurrency (it\'s the underlying technology)',
          'Believing blockchain is inherently secure (only the ledger is tamper-resistant)',
          'Confusing decentralization with anonymity',
          'Not understanding that 51% attacks can rewrite history'
        ]
      },
      {
        title: 'Cryptographic Hash Functions in Blockchain',
        explanation: 'SHA-256 (Bitcoin) and Keccak-256 (Ethereum) produce fixed-length outputs from any input. Key properties: deterministic, pre-image resistant, collision resistant, and avalanche effect (tiny input change = completely different hash). Each block\'s hash includes the previous block\'s hash, creating the chain.',
        whyMatters: 'Hash function weaknesses directly compromise blockchain integrity. SOC analysts investigating crypto incidents need to understand hash-based verification to validate transaction authenticity and detect hash collision attacks.',
        commonMistakes: [
          'Thinking hashing is encryption (hashing is one-way, encryption is reversible)',
          'Not understanding birthday attack probability on hash functions',
          'Ignoring that quantum computing threatens current hash function security',
          'Confusing hash rate with network security level'
        ]
      },
      {
        title: 'Consensus Mechanisms: PoW vs PoS vs BFT',
        explanation: 'Proof of Work: miners compete to solve computational puzzles (energy-intensive, Sybil-resistant). Proof of Stake: validators lock tokens as collateral (energy-efficient, slashing penalties). Byzantine Fault Tolerance: voting-based finality (fast, used in enterprise chains). Each has different attack surfaces.',
        whyMatters: 'The consensus mechanism determines the attack vectors. PoW is vulnerable to 51% attacks and selfish mining. PoS faces nothing-at-stake and long-range attacks. BFT assumes <1/3 malicious nodes. Security assessments must match the consensus model.',
        commonMistakes: [
          'Assuming PoS is simply "better" than PoW without understanding trade-offs',
          'Not considering the economic cost of attacking each mechanism',
          'Ignoring validator centralization risks in PoS networks',
          'Confusing finality types: probabilistic (PoW) vs deterministic (BFT)'
        ]
      },
      {
        title: 'Merkle Trees & Transaction Verification',
        explanation: 'Merkle trees organize transactions into a binary tree of hashes. The root hash summarizes all transactions in a block. This enables Simple Payment Verification (SPV) — lightweight clients can verify a transaction exists without downloading the entire blockchain, just the Merkle path.',
        whyMatters: 'Understanding Merkle proofs is essential for forensic analysis. When investigating suspicious transactions, analysts use Merkle verification to confirm transaction inclusion without relying on third-party explorers that could be compromised.',
        commonMistakes: [
          'Not understanding that Merkle proofs enable efficient verification',
          'Confusing Merkle roots with block hashes',
          'Ignoring that SPV clients have weaker security assumptions',
          'Not considering Merkle tree attacks on light clients'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-hash-verification',
        title: 'Blockchain Hash Chain Verification Lab',
        description: 'Build a mini blockchain from scratch — create blocks, compute SHA-256 hashes, link them, and demonstrate tamper detection. Modify a historical block and observe cascade hash failure.',
        difficulty: 'beginner',
        estimatedTime: '45 min',
        steps: [
          { instruction: 'Generate SHA-256 hashes for sample transaction data using Python hashlib', details: 'Create a genesis block with timestamp, nonce, and transaction list. Hash it and record the output.' },
          { instruction: 'Chain 5 blocks together using previous-hash linkage', details: 'Each new block includes the hash of the previous block. Verify the chain integrity after building.' },
          { instruction: 'Tamper with Block 2 data and observe hash cascade failure', details: 'Modify a single character in Block 2\'s transaction data. Recompute hashes and identify where the chain breaks.' },
          { instruction: 'Implement Merkle tree for transaction verification', details: 'Build a Merkle tree from 8 transactions. Generate and verify a Merkle proof for a specific transaction.' }
        ]
      },
      {
        id: 'lab-consensus-sim',
        title: 'Consensus Mechanism Simulation',
        description: 'Simulate PoW mining, PoS validator selection, and BFT voting rounds. Observe how each mechanism reaches agreement and what happens when malicious nodes are introduced.',
        difficulty: 'intermediate',
        estimatedTime: '60 min',
        steps: [
          { instruction: 'Simulate PoW mining with adjustable difficulty', details: 'Write a mining loop that finds nonces producing hashes below a target. Measure computational cost at different difficulties.' },
          { instruction: 'Simulate PoS validator selection with weighted random', details: 'Model stake-weighted selection. Observe how stake concentration affects validator distribution.' },
          { instruction: 'Introduce a 51% attacker in PoW simulation', details: 'Demonstrate how controlling majority hash power allows chain reorganization and double-spending.' },
          { instruction: 'Compare finality times across mechanisms', details: 'Measure blocks-to-finality for PoW (probabilistic) vs BFT (deterministic). Document security trade-offs.' }
        ]
      }
    ]
  },
  {
    id: 'crypto-wallets-keys',
    number: 2,
    title: 'Cryptographic Keys, Wallets & Identity',
    subtitle: 'Public Key Infrastructure in Blockchain',
    description: 'Master the cryptographic identity layer — ECDSA key pairs, wallet types (hot/cold/hardware/multisig), HD wallet derivation paths, and address generation. Understand how private key compromise is the #1 attack vector in blockchain security.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'ECDSA Key Pairs & Digital Signatures',
        explanation: 'Blockchain uses Elliptic Curve Digital Signature Algorithm (ECDSA) with the secp256k1 curve. Private key (256-bit random number) → Public key (point on the curve) → Address (hash of public key). Signing proves ownership without revealing the private key.',
        whyMatters: 'Private key theft = complete asset loss with no recourse. Unlike traditional finance, there\'s no "forgot password" or chargebacks. SOC analysts investigating crypto theft must understand the key hierarchy to trace compromise vectors.',
        commonMistakes: [
          'Storing private keys in plaintext or screenshots',
          'Confusing wallet address with public key (address is a hash of the public key)',
          'Not understanding that private key recovery is mathematically impossible',
          'Ignoring that quantum computers threaten ECDSA (Shor\'s algorithm)'
        ]
      },
      {
        title: 'Wallet Architecture: Hot, Cold, Hardware, Multisig',
        explanation: 'Hot wallets: connected to internet (convenient, vulnerable). Cold wallets: air-gapped storage (secure, inconvenient). Hardware wallets: dedicated devices with secure elements (Ledger, Trezor). Multisig: requires M-of-N signatures (organizational security).',
        whyMatters: 'Wallet type determines the attack surface. Hot wallets are targets for malware and phishing. Hardware wallets can have supply-chain attacks. Multisig adds operational complexity but prevents single-point-of-failure key compromise.',
        commonMistakes: [
          'Using hot wallets for large holdings',
          'Not verifying hardware wallet authenticity (supply chain attacks)',
          'Setting multisig with all keys on the same device',
          'Not implementing proper key ceremony procedures'
        ]
      },
      {
        title: 'HD Wallets & BIP-39 Seed Phrases',
        explanation: 'Hierarchical Deterministic (HD) wallets derive unlimited key pairs from a single seed. BIP-39 converts the seed to a 12/24-word mnemonic. BIP-44 defines derivation paths: m/44\'/60\'/0\'/0/0 (purpose/coin/account/change/index). One seed = infinite addresses.',
        whyMatters: 'Seed phrase compromise exposes ALL derived addresses. Social engineering attacks targeting seed phrases are the most common crypto theft vector. Analysts must understand derivation paths to scope the blast radius of a seed phrase leak.',
        commonMistakes: [
          'Storing seed phrases digitally (photos, cloud storage, notes apps)',
          'Not understanding that seed phrase = all keys, not just one wallet',
          'Using predictable passphrases as the optional 25th word',
          'Not testing seed phrase recovery before storing large values'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-key-generation',
        title: 'Cryptographic Key Generation & Wallet Lab',
        description: 'Generate ECDSA key pairs, derive addresses, sign and verify transactions, and simulate seed phrase recovery. All operations performed locally — never use generated keys for real assets.',
        difficulty: 'intermediate',
        estimatedTime: '50 min',
        steps: [
          { instruction: 'Generate an ECDSA key pair using secp256k1', details: 'Use Python\'s ecdsa library. Derive the public key and Ethereum-style address from the private key.' },
          { instruction: 'Sign a transaction message and verify the signature', details: 'Create a sample transaction, sign it with the private key, verify with the public key. Tamper with the message and observe verification failure.' },
          { instruction: 'Implement BIP-39 mnemonic generation', details: 'Generate entropy, compute checksum, map to wordlist. Convert mnemonic back to seed and derive master key.' },
          { instruction: 'Simulate seed phrase compromise blast radius', details: 'From a single seed, derive 10 addresses. Show that all 10 are compromised when the seed is exposed.' }
        ]
      }
    ]
  },
  {
    id: 'smart-contracts-security',
    number: 3,
    title: 'Smart Contract Architecture & Security',
    subtitle: 'Code is Law — And Code Has Bugs',
    description: 'Understand smart contract execution models (EVM, WASM), common vulnerability classes (reentrancy, integer overflow, access control), and how $billions have been lost to smart contract exploits. Learn to read Solidity at a security-audit level.',
    duration: '5-6 hours',
    concepts: [
      {
        title: 'What is a Smart Contract?',
        explanation: 'A smart contract is self-executing code deployed on a blockchain. Once deployed, it runs exactly as written — no one can modify it (unless designed with upgrade patterns). It holds assets, enforces rules, and executes automatically when conditions are met.',
        whyMatters: 'Smart contracts manage billions in assets. A single bug can drain an entire protocol. The DAO hack ($60M), Parity wallet freeze ($300M), and Wormhole bridge exploit ($320M) all stemmed from smart contract vulnerabilities.',
        commonMistakes: [
          'Assuming deployed contracts can be easily "fixed" (they\'re immutable by default)',
          'Not understanding gas costs and execution limits',
          'Treating smart contracts like traditional software (no patches, no rollbacks)',
          'Ignoring that contract interactions create complex attack surfaces'
        ]
      },
      {
        title: 'Reentrancy Attacks — The DAO Vulnerability',
        explanation: 'Reentrancy occurs when a contract calls an external contract before updating its own state. The external contract can re-enter the original function before the state change, draining funds repeatedly. The DAO hack exploited this pattern to steal $60M in ETH.',
        whyMatters: 'Reentrancy is the most infamous smart contract vulnerability. Every SOC analyst working in DeFi security must recognize reentrancy patterns in audit reports and understand the Checks-Effects-Interactions pattern that prevents it.',
        commonMistakes: [
          'Only checking for direct reentrancy (cross-function reentrancy exists)',
          'Assuming ReentrancyGuard alone is sufficient (read-only reentrancy bypasses it)',
          'Not understanding that reentrancy applies to any external call, not just ETH transfers',
          'Ignoring cross-contract reentrancy in multi-contract protocols'
        ]
      },
      {
        title: 'Access Control & Privilege Escalation',
        explanation: 'Smart contracts often have admin functions (pause, upgrade, mint). If access control is misconfigured — missing onlyOwner modifiers, default visibility, or unprotected initializers — attackers can assume admin roles and drain funds.',
        whyMatters: 'Access control failures are the second most common DeFi exploit vector. Unprotected initialize() functions and missing role checks have led to hundreds of millions in losses. Security audits must verify every privileged function.',
        commonMistakes: [
          'Leaving functions as public when they should be internal/private',
          'Not protecting initializer functions in upgradeable contracts',
          'Single admin key controlling protocol treasury (no multisig)',
          'Not implementing timelock delays on critical admin operations'
        ]
      },
      {
        title: 'Flash Loan Attacks & Oracle Manipulation',
        explanation: 'Flash loans allow borrowing millions without collateral — if repaid in the same transaction. Attackers use flash loans to manipulate on-chain price oracles, execute arbitrage, or exploit protocols that rely on spot prices. Single-transaction exploits can drain entire liquidity pools.',
        whyMatters: 'Flash loan attacks are the signature DeFi exploit of the last 3 years. Understanding them requires grasping atomic transactions, price oracle design, and liquidity pool mechanics. SOC teams monitoring DeFi must recognize flash loan patterns in mempool data.',
        commonMistakes: [
          'Using on-chain spot prices as oracles (easily manipulable)',
          'Not understanding that flash loans make capital requirements irrelevant for attackers',
          'Ignoring TWAP (Time-Weighted Average Price) oracle alternatives',
          'Assuming oracle manipulation requires sustained capital (flash loans eliminate this)'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-reentrancy-attack',
        title: 'Reentrancy Attack Simulation Lab',
        description: 'Deploy a vulnerable smart contract in a local test environment. Execute a reentrancy attack, then implement the Checks-Effects-Interactions fix. Document the exploit chain for incident reporting.',
        difficulty: 'advanced',
        estimatedTime: '75 min',
        steps: [
          { instruction: 'Deploy a vulnerable "Vault" contract with a withdraw function', details: 'The contract sends ETH before updating the balance mapping — classic reentrancy setup.' },
          { instruction: 'Create an attacker contract with a malicious receive() function', details: 'The receive() function re-enters withdraw() before the first call completes, draining the vault.' },
          { instruction: 'Execute the attack and document the transaction trace', details: 'Observe the recursive call pattern in the transaction trace. Calculate total funds drained.' },
          { instruction: 'Fix the vulnerability using Checks-Effects-Interactions pattern', details: 'Update the balance BEFORE sending ETH. Add ReentrancyGuard. Verify the attack no longer works.' }
        ]
      },
      {
        id: 'lab-flash-loan-oracle',
        title: 'Flash Loan Oracle Manipulation Lab',
        description: 'Simulate a flash loan attack that manipulates an AMM price oracle to exploit a lending protocol. Understand why TWAP oracles and Chainlink feeds prevent this attack.',
        difficulty: 'advanced',
        estimatedTime: '60 min',
        steps: [
          { instruction: 'Set up a simplified AMM liquidity pool and a lending protocol that uses it as a price oracle', details: 'The lending protocol checks the AMM spot price to determine collateral ratios.' },
          { instruction: 'Execute a flash loan to manipulate the AMM price', details: 'Borrow a large amount, trade to move the price, exploit the lending protocol at the manipulated price, repay the loan — all in one transaction.' },
          { instruction: 'Implement TWAP oracle as a fix', details: 'Replace spot price with time-weighted average. Show that single-transaction manipulation no longer works.' },
          { instruction: 'Document the attack for SOC incident report', details: 'Create a timeline, transaction trace, and root cause analysis suitable for a security incident report.' }
        ]
      }
    ]
  },
  {
    id: 'defi-protocols-security',
    number: 4,
    title: 'DeFi Protocol Security & Risk Analysis',
    subtitle: 'Decentralized Finance Attack Surfaces',
    description: 'Analyze the security architecture of major DeFi protocol types — AMMs, lending protocols, bridges, and yield aggregators. Understand TVL risk, impermanent loss, liquidation cascades, and how DeFi exploits compound across protocols.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'AMM Mechanics & Security Risks',
        explanation: 'Automated Market Makers (Uniswap, Curve) use mathematical formulas (x*y=k) instead of order books. Liquidity providers deposit token pairs and earn fees. Risks: impermanent loss, sandwich attacks, MEV extraction, and pool manipulation.',
        whyMatters: 'AMMs hold billions in TVL and are primary targets for MEV bots and sandwich attacks. Understanding the constant product formula is essential for analyzing DeFi exploits and assessing protocol risk.',
        commonMistakes: [
          'Not understanding impermanent loss in volatile markets',
          'Ignoring sandwich attack risks when making large trades',
          'Assuming higher APY means better returns (often temporary or inflated)',
          'Not considering smart contract risk alongside financial risk'
        ]
      },
      {
        title: 'Cross-Chain Bridge Vulnerabilities',
        explanation: 'Bridges transfer assets between blockchains using lock-and-mint or burn-and-mint mechanisms. They are the highest-value targets in crypto — Ronin ($625M), Wormhole ($320M), Nomad ($190M) were all bridge exploits. Bridge security relies on validator sets, multisig, or cryptographic proofs.',
        whyMatters: 'Bridge exploits represent the largest single losses in crypto history. They combine smart contract risk, validator trust assumptions, and cross-chain complexity. SOC teams must monitor bridge validators and contract interactions.',
        commonMistakes: [
          'Trusting bridge security without auditing the validator set',
          'Not understanding that wrapped tokens have counterparty risk',
          'Ignoring that bridges create single points of failure between chains',
          'Not monitoring bridge contract upgrades and admin key changes'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-defi-risk-assessment',
        title: 'DeFi Protocol Risk Assessment Lab',
        description: 'Perform a structured security risk assessment of a DeFi protocol — analyze smart contract audits, TVL concentration, admin key controls, oracle dependencies, and bridge trust assumptions.',
        difficulty: 'intermediate',
        estimatedTime: '55 min',
        steps: [
          { instruction: 'Review a protocol\'s smart contract audit report', details: 'Identify findings by severity. Assess which findings were fixed and which were accepted as risk.' },
          { instruction: 'Analyze admin key and governance controls', details: 'Map the key hierarchy: who can upgrade contracts, pause protocol, change parameters? Is multisig used?' },
          { instruction: 'Evaluate oracle dependencies and manipulation risk', details: 'Identify which oracles the protocol uses. Assess flash loan attack feasibility based on oracle design.' },
          { instruction: 'Produce a SOC-grade risk assessment report', details: 'Consolidate findings into a risk matrix with likelihood × impact scoring. Recommend monitoring controls.' }
        ]
      }
    ]
  },
  // ── SECTION 2: BLOCKCHAIN + NETWORKING (Modules 5-8) ──
  {
    id: 'blockchain-networking',
    number: 5,
    title: 'Blockchain Network Architecture & P2P Protocols',
    subtitle: 'Network-Level Security for Distributed Ledgers',
    description: 'Understand how blockchain nodes communicate — P2P gossip protocols, node discovery (Kademlia DHT), block propagation, mempool management, and network-layer attacks (eclipse attacks, BGP hijacking, transaction censorship).',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'P2P Network Topology & Node Discovery',
        explanation: 'Blockchain networks use peer-to-peer gossip protocols for transaction and block propagation. Node discovery uses DHT (Distributed Hash Table) or DNS seeds. Unlike client-server, every node is both client and server — there\'s no central point to take down.',
        whyMatters: 'Network-level attacks on blockchains target the P2P layer. Eclipse attacks isolate a node from honest peers, feeding it attacker-controlled data. Understanding P2P topology is essential for detecting and preventing network-layer blockchain attacks.',
        commonMistakes: [
          'Assuming P2P networks are immune to man-in-the-middle attacks',
          'Not understanding eclipse attacks and Sybil resistance at the network layer',
          'Ignoring that ISPs can see and censor unencrypted blockchain traffic',
          'Not considering that node diversity (geographic, ISP, client) matters for security'
        ]
      },
      {
        title: 'Mempool Analysis & MEV (Miner Extractable Value)',
        explanation: 'The mempool is the waiting room for unconfirmed transactions. Miners/validators can reorder, include, or exclude transactions for profit — this is MEV. Front-running, back-running, and sandwich attacks exploit mempool visibility to extract value from other users\' transactions.',
        whyMatters: 'MEV is a $600M+ annual market that directly impacts transaction security. SOC analysts monitoring DeFi must understand mempool dynamics to detect front-running attacks and protect institutional trades.',
        commonMistakes: [
          'Assuming transaction order is fair (it\'s auction-based)',
          'Not understanding that public mempools expose trade intent',
          'Ignoring private transaction relays (Flashbots, MEV-Share) as protection',
          'Not monitoring for sandwich attacks on institutional DeFi positions'
        ]
      },
      {
        title: 'Eclipse Attacks & Network Partitioning',
        explanation: 'An eclipse attack surrounds a target node with attacker-controlled peers, isolating it from the honest network. The victim sees only attacker-crafted blocks and transactions. This enables double-spending against the eclipsed node and selfish mining amplification.',
        whyMatters: 'Eclipse attacks are practical and have been demonstrated on Bitcoin and Ethereum. Node operators and exchanges must implement peer diversity requirements, IP-based connection limits, and anomaly detection on peer behavior.',
        commonMistakes: [
          'Running nodes with default peer settings (no diversity requirements)',
          'Not monitoring peer connection patterns for suspicious clustering',
          'Assuming firewalls prevent eclipse attacks (it\'s about logical, not physical isolation)',
          'Not implementing outbound connection randomization'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-p2p-network-analysis',
        title: 'Blockchain P2P Network Analysis Lab',
        description: 'Monitor blockchain P2P traffic, analyze node connectivity patterns, detect eclipse attack indicators, and implement peer diversity controls.',
        difficulty: 'intermediate',
        estimatedTime: '60 min',
        steps: [
          { instruction: 'Capture and analyze blockchain P2P protocol messages', details: 'Use packet capture to observe node handshake, version exchange, and block/transaction propagation.' },
          { instruction: 'Map node peer connections and identify clustering', details: 'Visualize the peer graph. Identify suspicious patterns: all peers from same ASN, geographic concentration.' },
          { instruction: 'Simulate an eclipse attack on a test node', details: 'Flood a test node with attacker-controlled peer connections. Observe how the node\'s view of the blockchain diverges.' },
          { instruction: 'Implement eclipse attack mitigations', details: 'Configure peer diversity requirements, connection limits per subnet, and trusted seed nodes. Verify protections.' }
        ]
      }
    ]
  },
  {
    id: 'blockchain-dns-bgp',
    number: 6,
    title: 'DNS, BGP & Infrastructure Attacks on Blockchain',
    subtitle: 'How Traditional Network Attacks Target Crypto',
    description: 'Analyze how traditional network attacks (BGP hijacking, DNS poisoning, DDoS) are weaponized against blockchain infrastructure — mining pools, RPC endpoints, block explorers, and exchange APIs.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'BGP Hijacking Against Mining Pools & Validators',
        explanation: 'BGP hijacking reroutes internet traffic through attacker-controlled routers. Against blockchain: it can redirect mining pool traffic to steal hash power, intercept validator communications to delay block proposals, or MitM RPC connections to feed false data to wallets.',
        whyMatters: 'Real-world BGP attacks have targeted crypto mining pools and exchanges. The 2018 Amazon Route 53 BGP hijack redirected MyEtherWallet traffic, stealing $150K. Network security teams must monitor BGP announcements for crypto infrastructure.',
        commonMistakes: [
          'Assuming HTTPS prevents BGP-based attacks (attackers can obtain valid certificates)',
          'Not monitoring BGP feeds for your organization\'s IP prefixes',
          'Running critical blockchain infrastructure without RPKI deployment',
          'Ignoring that cloud-hosted nodes inherit the cloud provider\'s BGP security posture'
        ]
      },
      {
        title: 'DNS Attacks on Crypto Frontends',
        explanation: 'DeFi protocols often have web frontends hosted on traditional DNS. DNS cache poisoning, registrar compromise, or DNS hijacking can redirect users to phishing sites that drain wallets. ENS (Ethereum Name Service) provides blockchain-native naming but has its own risks.',
        whyMatters: 'Multiple DeFi protocols have been compromised through DNS attacks — BadgerDAO ($120M), Curve Finance, and others. The frontend is the weakest link: decentralized protocol, centralized DNS. SOC teams must monitor DNS records for crypto properties.',
        commonMistakes: [
          'Assuming decentralized protocols have decentralized frontends',
          'Not implementing DNSSEC for crypto-related domains',
          'Trusting ENS names without verifying the underlying contract address',
          'Not monitoring domain registrar account security with MFA and domain lock'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-infra-attack-detection',
        title: 'Blockchain Infrastructure Attack Detection Lab',
        description: 'Monitor and detect BGP anomalies, DNS hijacking attempts, and DDoS attacks targeting blockchain infrastructure using network security tools.',
        difficulty: 'intermediate',
        estimatedTime: '55 min',
        steps: [
          { instruction: 'Set up BGP monitoring for blockchain infrastructure IP ranges', details: 'Configure BGP feed monitoring. Create alerts for unexpected route announcements or AS path changes.' },
          { instruction: 'Detect DNS hijacking of a simulated DeFi frontend', details: 'Monitor DNS records for a test domain. Inject a spoofed DNS response and detect the anomaly.' },
          { instruction: 'Analyze a DDoS attack pattern targeting an RPC endpoint', details: 'Review traffic logs showing volumetric and application-layer DDoS against a blockchain RPC node.' },
          { instruction: 'Create a blockchain infrastructure monitoring playbook', details: 'Document detection rules, response procedures, and escalation criteria for each attack type.' }
        ]
      }
    ]
  },
  {
    id: 'network-forensics-blockchain',
    number: 7,
    title: 'Network Forensics for Blockchain Transactions',
    subtitle: 'Tracing Transactions Across Networks and Chains',
    description: 'Apply network forensics techniques to blockchain — trace transactions across chains, analyze mixer/tumbler patterns, identify exchange deposit clustering, and correlate on-chain data with traditional network indicators.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'Transaction Graph Analysis',
        explanation: 'Every blockchain transaction creates a directed graph: inputs → outputs. By analyzing transaction patterns — fan-out (one-to-many), fan-in (many-to-one), peeling chains (change addresses), and coinjoin patterns — investigators can trace fund flows despite pseudonymity.',
        whyMatters: 'Law enforcement and compliance teams use transaction graph analysis to trace stolen funds, identify money laundering patterns, and link pseudonymous addresses to real-world entities. This is the core skill for blockchain forensics.',
        commonMistakes: [
          'Assuming blockchain transactions are anonymous (they\'re pseudonymous — traceable)',
          'Not understanding UTXO vs account model implications for tracing',
          'Ignoring that exchange KYC creates de-anonymization points',
          'Over-relying on automated tools without understanding the underlying graph theory'
        ]
      },
      {
        title: 'Mixer & Privacy Protocol Analysis',
        explanation: 'Mixers (Tornado Cash, Wasabi Wallet) break the transaction graph by pooling funds from multiple users. Fixed denomination deposits, time delays, and zero-knowledge proofs make tracing difficult but not impossible. Pattern analysis, timing correlation, and deposit amount matching can sometimes de-anonymize mixer usage.',
        whyMatters: 'Mixers are used by both privacy-conscious users and criminals. OFAC sanctioned Tornado Cash in 2022. SOC analysts must understand how mixers work to assess whether traced funds have been laundered and to support compliance reporting.',
        commonMistakes: [
          'Assuming mixer usage = criminal activity (legitimate privacy use cases exist)',
          'Not tracking mixer contract interactions in on-chain monitoring',
          'Ignoring timing analysis as a de-anonymization technique',
          'Not understanding the regulatory landscape around mixer usage'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-tx-graph-tracing',
        title: 'Blockchain Transaction Tracing Lab',
        description: 'Trace a simulated theft through multiple hops, mixer interactions, and cross-chain bridges. Build an evidence chain suitable for law enforcement reporting.',
        difficulty: 'advanced',
        estimatedTime: '70 min',
        steps: [
          { instruction: 'Map the initial theft transaction and identify the attacker\'s first-hop address', details: 'Analyze the exploit transaction. Identify funds flowing from the victim contract to the attacker\'s address.' },
          { instruction: 'Trace funds through 5 intermediate addresses', details: 'Follow the transaction graph. Identify peeling chain patterns (small amounts split off at each hop).' },
          { instruction: 'Detect mixer interaction and document the break in the trace', details: 'Identify the deposit to a mixer contract. Document the amount, denomination, and timestamp for potential correlation.' },
          { instruction: 'Identify exchange deposit and produce a forensic report', details: 'Detect funds arriving at a known exchange address. Create a formal report with transaction hashes, timestamps, and amounts.' }
        ]
      }
    ]
  },
  {
    id: 'vpn-tor-blockchain',
    number: 8,
    title: 'Privacy Networks, VPNs & Blockchain Anonymity',
    subtitle: 'Network Privacy vs Blockchain Transparency',
    description: 'Understand how VPNs, Tor, and I2P intersect with blockchain privacy. Analyze how privacy-focused blockchains (Monero, Zcash) implement network-level and protocol-level privacy, and the implications for SOC monitoring and compliance.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'Tor & Blockchain: Network-Level Anonymity',
        explanation: 'Running a blockchain node over Tor hides the node\'s IP address but introduces latency and potential Sybil attacks on Tor exit nodes. Bitcoin supports Tor natively. Some attackers broadcast transactions through Tor to avoid IP-based tracing.',
        whyMatters: 'SOC teams monitoring blockchain infrastructure must understand Tor\'s role. Detecting Tor-originating transactions may indicate privacy-conscious users or threat actors. The trade-off: Tor adds privacy but increases eclipse attack vulnerability.',
        commonMistakes: [
          'Assuming Tor makes blockchain transactions untraceable (on-chain data is still public)',
          'Not understanding that Tor exit node operators can observe traffic metadata',
          'Blocking all Tor connections without considering legitimate privacy use cases',
          'Confusing network-layer anonymity with transaction-layer privacy'
        ]
      },
      {
        title: 'Privacy Coins: Monero, Zcash, and Detection',
        explanation: 'Monero uses ring signatures, stealth addresses, and RingCT to hide sender, receiver, and amount. Zcash uses zk-SNARKs for optional privacy (shielded transactions). These make traditional transaction graph analysis ineffective but are subject to statistical and heuristic analysis.',
        whyMatters: 'Privacy coins are frequently used in ransomware demands and darknet markets. Compliance teams must understand the technical privacy guarantees and their limitations. Research shows Monero tracing is partially possible through timing analysis and output poisoning.',
        commonMistakes: [
          'Assuming privacy coins are completely untraceable (research shows partial traceability)',
          'Not understanding the difference between default privacy (Monero) and optional privacy (Zcash)',
          'Ignoring that exchange on/off ramps create de-anonymization points for privacy coins',
          'Not monitoring for privacy coin mining malware (cryptojacking)'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-privacy-network-analysis',
        title: 'Blockchain Privacy Network Analysis Lab',
        description: 'Analyze the intersection of network privacy tools and blockchain transactions. Detect Tor-originating transactions, assess privacy coin tracing feasibility, and create monitoring playbooks.',
        difficulty: 'advanced',
        estimatedTime: '50 min',
        steps: [
          { instruction: 'Identify Tor-originating blockchain node connections', details: 'Analyze node connection logs. Identify Tor exit node IPs and assess patterns.' },
          { instruction: 'Compare transaction traceability across Bitcoin, Monero, and Zcash', details: 'Attempt to trace test transactions on each chain. Document what information is publicly visible.' },
          { instruction: 'Analyze cryptojacking detection strategies for privacy coin mining', details: 'Review CPU usage patterns, network traffic signatures, and mining pool communications.' },
          { instruction: 'Create a SOC monitoring playbook for privacy-enhanced transactions', details: 'Define detection rules, escalation procedures, and compliance reporting for privacy coin activity.' }
        ]
      }
    ]
  },
  // ── SECTION 3: BLOCKCHAIN SOC OPERATIONS (Modules 9-13) ──
  {
    id: 'blockchain-soc-monitoring',
    number: 9,
    title: 'Blockchain SOC Monitoring & Alert Engineering',
    subtitle: 'Building Detection Rules for On-Chain Threats',
    description: 'Design and implement blockchain-specific SIEM rules, on-chain monitoring alerts, and DeFi risk dashboards. Learn to detect rug pulls, flash loan attacks, bridge exploits, and wallet drainer contracts in real-time.',
    duration: '5-6 hours',
    concepts: [
      {
        title: 'On-Chain Monitoring Architecture',
        explanation: 'Blockchain SOC monitoring requires: (1) Node infrastructure for real-time block/transaction data, (2) Event indexers for smart contract events, (3) Mempool monitors for pre-confirmation threats, (4) Cross-chain aggregators for bridge monitoring. Tools: Forta Network, Tenderly, custom Ethers.js listeners.',
        whyMatters: 'Traditional SIEM doesn\'t cover on-chain threats. Blockchain SOC teams need specialized tooling to detect smart contract exploits, large fund movements, and protocol manipulation. Detection latency matters — exploits complete in seconds.',
        commonMistakes: [
          'Trying to monitor blockchain with only traditional SIEM (missing contract-level events)',
          'Not monitoring mempool for pre-confirmation attack signals',
          'Relying solely on third-party block explorers instead of running own nodes',
          'Not implementing cross-chain monitoring for bridge-related threats'
        ]
      },
      {
        title: 'Detection Rules for Common Exploits',
        explanation: 'Key detection patterns: (1) Flash loan: single-tx borrow → manipulation → repay, (2) Rug pull: liquidity removal + ownership renounce, (3) Bridge exploit: unusual minting without corresponding lock, (4) Wallet drainer: approve() calls to known malicious contracts, (5) Governance attack: sudden voting power acquisition.',
        whyMatters: 'Each DeFi exploit type has a detectable on-chain signature. Building detection rules for these patterns enables proactive alerting before user funds are completely drained. Speed of detection = funds saved.',
        commonMistakes: [
          'Creating detection rules with too many false positives (normal DeFi activity looks unusual)',
          'Not correlating on-chain signals with off-chain indicators (social media, governance forums)',
          'Ignoring time-based patterns (attacks often happen during low-activity periods)',
          'Not maintaining detection rule libraries as new attack patterns emerge'
        ]
      },
      {
        title: 'Incident Classification for Blockchain Events',
        explanation: 'Blockchain incidents don\'t fit traditional classification. Proposed taxonomy: P1-Critical (active exploit, funds draining), P2-High (suspicious contract deployment, large unusual transfers), P3-Medium (governance proposal anomaly, oracle deviation), P4-Low (new contract interaction, minor slippage).',
        whyMatters: 'Without proper classification, blockchain SOC teams either alert on everything (fatigue) or miss critical exploits. The classification must account for the speed of blockchain attacks — P1 response window may be seconds, not hours.',
        commonMistakes: [
          'Using traditional ITSM severity levels without blockchain context',
          'Not factoring TVL at risk into severity classification',
          'Treating all large transfers as suspicious (whales move funds regularly)',
          'Not having automated response playbooks for P1 blockchain incidents'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-blockchain-siem-rules',
        title: 'Blockchain SIEM Rule Engineering Lab',
        description: 'Create detection rules for common blockchain exploit patterns. Ingest simulated on-chain data into a SIEM, build correlation rules, and test against known exploit signatures.',
        difficulty: 'advanced',
        estimatedTime: '75 min',
        steps: [
          { instruction: 'Ingest simulated blockchain event logs into the SIEM', details: 'Parse transaction data, contract events, and mempool entries into structured SIEM format.' },
          { instruction: 'Create detection rules for flash loan attacks', details: 'Build rules detecting single-transaction borrow-manipulate-repay patterns with high value thresholds.' },
          { instruction: 'Create detection rules for rug pull indicators', details: 'Monitor for liquidity removal events, ownership changes, and approval revocations in sequence.' },
          { instruction: 'Test rules against simulated attack data and tune false positives', details: 'Run historical exploit data through rules. Adjust thresholds to minimize false positives while maintaining detection.' }
        ]
      }
    ]
  },
  {
    id: 'crypto-incident-response',
    number: 10,
    title: 'Cryptocurrency Incident Response',
    subtitle: 'When Millions Vanish in Seconds',
    description: 'Execute blockchain-specific incident response — from initial detection through containment, fund tracing, law enforcement coordination, and recovery. Learn the unique challenges of responding to incidents where "rollback" isn\'t an option.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'Blockchain IR vs Traditional IR',
        explanation: 'Key differences: (1) No rollback — transactions are final, (2) Speed matters more — funds can be moved in seconds, (3) Global jurisdiction — attacker could be anywhere, (4) Public ledger — evidence is transparent but attacker is pseudonymous, (5) Limited containment — you can\'t "isolate" a blockchain.',
        whyMatters: 'Traditional IR playbooks assume you can contain, eradicate, and recover. In blockchain incidents, once funds are transferred, containment is impossible unless you can freeze downstream addresses (exchange cooperation) or pause smart contracts.',
        commonMistakes: [
          'Following traditional IR timelines (blockchain needs seconds, not hours)',
          'Not having pre-established relationships with exchanges for emergency freezing',
          'Attempting to contact law enforcement before attempting on-chain containment',
          'Not having a contract pause mechanism as a kill switch for DeFi protocols'
        ]
      },
      {
        title: 'Fund Recovery & Exchange Cooperation',
        explanation: 'Post-exploit fund recovery: (1) Trace funds to exchange deposit addresses, (2) Contact exchange compliance teams with evidence, (3) File law enforcement reports (FBI IC3, local cybercrime units), (4) Engage blockchain analytics firms (Chainalysis, Elliptic), (5) Consider on-chain messaging to the attacker (sometimes works for bug bounty negotiations).',
        whyMatters: 'Fund recovery success rate depends on speed and evidence quality. Exchanges can freeze accounts if provided with transaction hashes, victim verification, and law enforcement report numbers within hours. Delays of days reduce recovery probability to near-zero.',
        commonMistakes: [
          'Not having exchange emergency contact lists prepared before incidents',
          'Providing incomplete evidence to exchanges (missing transaction hashes, amounts)',
          'Not preserving the chain of custody for on-chain evidence',
          'Publicly disclosing the exploit before attempting private recovery'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-crypto-ir-tabletop',
        title: 'Cryptocurrency Incident Response Tabletop Exercise',
        description: 'Execute a simulated DeFi exploit response — from SIEM alert through fund tracing, exchange coordination, and public disclosure. Practice decision-making under time pressure.',
        difficulty: 'advanced',
        estimatedTime: '65 min',
        steps: [
          { instruction: 'Receive and triage a blockchain SOC alert: "Unusual contract interaction — $2M TVL at risk"', details: 'Classify severity, activate IR team, begin initial analysis of the flagged transaction.' },
          { instruction: 'Trace exploited funds through 3 hops and a bridge transfer', details: 'Follow the money. Document each hop with transaction hash, timestamp, and amount.' },
          { instruction: 'Draft exchange freeze requests with supporting evidence', details: 'Prepare formal requests to 2 exchanges where funds were deposited. Include all required evidence.' },
          { instruction: 'Create post-incident report and lessons learned', details: 'Document timeline, root cause, funds recovered, and recommended preventive measures.' }
        ]
      }
    ]
  },
  {
    id: 'blockchain-threat-intel',
    number: 11,
    title: 'Blockchain Threat Intelligence & Attribution',
    subtitle: 'Tracking Threat Actors Across Chains',
    description: 'Build blockchain threat intelligence capabilities — address clustering, entity attribution, dark web monitoring for crypto threats, and integrating blockchain IOCs into traditional threat intelligence platforms.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'Address Clustering & Entity Attribution',
        explanation: 'Address clustering groups blockchain addresses belonging to the same entity using heuristics: common input ownership (UTXO), contract creation patterns, exchange deposit analysis, and cross-chain bridge correlations. Analytics firms maintain entity databases mapping clusters to real-world organizations.',
        whyMatters: 'Attribution transforms pseudonymous addresses into identified entities. This enables tracking threat actor infrastructure across campaigns, linking new exploits to known groups (Lazarus, FIN12), and providing actionable intelligence to law enforcement.',
        commonMistakes: [
          'Over-relying on automated clustering without manual verification',
          'Assuming one address = one entity (shared wallets, exchanges break this)',
          'Not considering that sophisticated actors use fresh addresses per operation',
          'Ignoring cross-chain activity when building entity profiles'
        ]
      },
      {
        title: 'Nation-State Blockchain Threats',
        explanation: 'North Korea\'s Lazarus Group has stolen $3B+ in cryptocurrency. Their TTPs include: social engineering targeting DeFi developers, supply chain attacks on crypto tools, sophisticated multi-chain laundering through mixers and bridges, and use of privacy coins for final off-ramping.',
        whyMatters: 'Nation-state actors represent the most sophisticated blockchain threat. Their operations span months, involve custom malware, and use advanced laundering techniques. Understanding their TTPs is essential for threat modeling DeFi protocols and exchanges.',
        commonMistakes: [
          'Underestimating the sophistication of nation-state crypto operations',
          'Not monitoring for social engineering targeting development teams',
          'Assuming sanctioned addresses are the only IOCs (they constantly generate new ones)',
          'Not sharing threat intelligence with industry groups (ISAC participation)'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-blockchain-threat-intel',
        title: 'Blockchain Threat Intelligence Lab',
        description: 'Build a threat intelligence profile for a simulated threat actor — cluster addresses, attribute activity, and integrate findings into a threat intelligence platform.',
        difficulty: 'advanced',
        estimatedTime: '60 min',
        steps: [
          { instruction: 'Analyze a set of related exploit transactions and cluster attacker addresses', details: 'Use common input heuristics and timing analysis to group addresses belonging to the same entity.' },
          { instruction: 'Cross-reference with known threat actor TTPs', details: 'Compare observed patterns with documented Lazarus Group, FIN12, and other crypto threat actor behaviors.' },
          { instruction: 'Create blockchain-specific IOCs for SIEM ingestion', details: 'Generate address lists, contract signatures, and behavioral patterns suitable for automated detection.' },
          { instruction: 'Produce a threat intelligence report', details: 'Write a structured threat intel report with MITRE ATT&CK mapping, IOCs, and recommended defensive actions.' }
        ]
      }
    ]
  },
  {
    id: 'crypto-compliance-aml',
    number: 12,
    title: 'Crypto Compliance, AML & Regulatory Framework',
    subtitle: 'Travel Rule, FATF, and Sanctions Compliance',
    description: 'Navigate the regulatory landscape for blockchain — KYC/AML requirements, FATF Travel Rule implementation, OFAC sanctions screening, and regulatory reporting obligations for crypto businesses. Understand how compliance intersects with SOC operations.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'FATF Travel Rule & Crypto Compliance',
        explanation: 'The FATF Travel Rule requires Virtual Asset Service Providers (VASPs) to share sender/receiver information for transactions above $1,000. Implementation challenges: no standard protocol, privacy conflicts, and identifying counterparty VASPs for unhosted wallet transactions.',
        whyMatters: 'Compliance failures result in massive fines and license revocations. SOC teams at crypto businesses must implement transaction monitoring that satisfies both security and compliance requirements. The Travel Rule specifically impacts how SOC handles large transfers.',
        commonMistakes: [
          'Treating compliance as a legal team problem, not a security operations issue',
          'Not implementing automated sanctions screening on every transaction',
          'Ignoring that different jurisdictions have different compliance thresholds',
          'Not maintaining updated sanctions lists (OFAC updates frequently)'
        ]
      },
      {
        title: 'Sanctions Screening & OFAC Compliance',
        explanation: 'OFAC (Office of Foreign Assets Control) maintains a sanctions list including blockchain addresses. Tornado Cash was sanctioned in 2022. Compliance requires screening every counterparty address against sanctions lists, which creates technical challenges for high-volume DeFi protocols.',
        whyMatters: 'Interacting with sanctioned addresses, even unknowingly, can result in severe penalties. SOC and compliance teams must implement real-time address screening. The challenge: sanctioned entities constantly create new addresses not yet on the list.',
        commonMistakes: [
          'Only screening direct counterparties (multi-hop sanctions risk exists)',
          'Not considering that sanctioned funds can contaminate innocent addresses',
          'Using outdated sanctions lists (must update in real-time)',
          'Not having a process for handling sanctions hits (freeze, report, escalate)'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-compliance-screening',
        title: 'Crypto Compliance & Sanctions Screening Lab',
        description: 'Implement a transaction monitoring and sanctions screening workflow. Screen addresses against OFAC lists, generate SARs, and handle compliance alerts.',
        difficulty: 'intermediate',
        estimatedTime: '50 min',
        steps: [
          { instruction: 'Set up address screening against a simulated sanctions list', details: 'Implement a screening function that checks transaction counterparties against known sanctioned addresses.' },
          { instruction: 'Process a compliance alert: transaction to a 2-hop sanctioned address', details: 'Determine if the transaction violates sanctions policy. Document the decision rationale.' },
          { instruction: 'Generate a Suspicious Activity Report (SAR)', details: 'Fill out a simulated SAR form with transaction details, suspicious indicators, and supporting evidence.' },
          { instruction: 'Create a compliance monitoring dashboard', details: 'Design metrics: transactions screened, sanctions hits, SAR filings, and average screening latency.' }
        ]
      }
    ]
  },
  {
    id: 'nft-security',
    number: 13,
    title: 'NFT Security & Digital Asset Protection',
    subtitle: 'Beyond JPEG — Real Security Risks in NFTs',
    description: 'Analyze NFT-specific security risks — marketplace exploits, metadata manipulation, royalty bypass attacks, wash trading detection, and the security implications of on-chain vs off-chain metadata storage.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'NFT Attack Vectors & Marketplace Exploits',
        explanation: 'NFT-specific attacks: (1) Signature replay — reusing approval signatures to drain NFTs, (2) Metadata manipulation — changing the image after sale, (3) Wash trading — inflating prices through self-trading, (4) Phishing via setApprovalForAll — tricking users into approving malicious contracts for all their NFTs.',
        whyMatters: 'NFT marketplace exploits have caused hundreds of millions in losses. The OpenSea Wyvern exploit ($1.7M) used signature replay. SOC teams must understand NFT-specific threats to protect platform users and detect marketplace manipulation.',
        commonMistakes: [
          'Assuming NFT theft is just phishing (smart contract exploits are common)',
          'Not understanding that setApprovalForAll is the most dangerous NFT function',
          'Ignoring that off-chain metadata can be changed after minting',
          'Not monitoring for wash trading patterns in marketplace data'
        ]
      },
      {
        title: 'On-Chain vs Off-Chain Metadata Security',
        explanation: 'Most NFT metadata (images, attributes) is stored off-chain on IPFS, Arweave, or centralized servers. On-chain metadata is immutable but expensive. Off-chain storage introduces availability risks (IPFS pinning), centralization risks (server shutdown), and integrity risks (metadata swaps).',
        whyMatters: 'Understanding metadata storage architecture is critical for assessing NFT collection security. A collection stored on a centralized server can have its art replaced. IPFS-stored collections can become inaccessible if pinning services stop.',
        commonMistakes: [
          'Assuming all NFTs are stored on-chain (most are not)',
          'Not verifying that IPFS content is properly pinned across multiple providers',
          'Trusting that metadata URLs won\'t change (centralized servers can redirect)',
          'Not checking token URI update permissions in the smart contract'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-nft-security-assessment',
        title: 'NFT Security Assessment Lab',
        description: 'Assess the security posture of a simulated NFT collection — analyze smart contract permissions, metadata storage, and marketplace interaction patterns.',
        difficulty: 'intermediate',
        estimatedTime: '45 min',
        steps: [
          { instruction: 'Audit an NFT smart contract for dangerous permissions', details: 'Check for unprotected mint functions, setApprovalForAll exposure, and admin key controls.' },
          { instruction: 'Verify metadata storage integrity', details: 'Check if metadata is on IPFS, Arweave, or centralized servers. Test accessibility and immutability.' },
          { instruction: 'Detect wash trading patterns in simulated marketplace data', details: 'Analyze transaction patterns for self-trading indicators: same wallet clusters, circular fund flows.' },
          { instruction: 'Create an NFT collection security scorecard', details: 'Rate the collection across contract security, metadata integrity, ownership controls, and marketplace safety.' }
        ]
      }
    ]
  },
  // ── SECTION 4: ADVANCED BLOCKCHAIN SECURITY (Modules 14-18) ──
  {
    id: 'web3-security-audit',
    number: 14,
    title: 'Web3 Security Auditing Methodology',
    subtitle: 'Professional Smart Contract Security Audits',
    description: 'Learn the professional smart contract auditing methodology — from scope definition through vulnerability identification, severity classification, and report writing. Use industry-standard tools: Slither, Mythril, Echidna, and manual review techniques.',
    duration: '5-6 hours',
    concepts: [
      {
        title: 'Audit Methodology: Automated + Manual',
        explanation: 'Professional audits combine automated analysis (Slither for static analysis, Mythril for symbolic execution, Echidna for fuzzing) with manual review (business logic, access control, economic attacks). Neither alone is sufficient — automated tools miss logic bugs, manual review misses edge cases.',
        whyMatters: 'Audited protocols still get exploited, but the probability drops dramatically. Understanding audit methodology helps SOC analysts assess whether a protocol\'s audit is thorough or superficial, and identify unaudited code paths that represent elevated risk.',
        commonMistakes: [
          'Relying solely on automated tools (they miss business logic vulnerabilities)',
          'Treating audit as a one-time event (code changes invalidate previous audits)',
          'Not auditing deployment scripts and infrastructure (just the smart contracts)',
          'Ignoring economic/game-theoretic attack vectors in the audit scope'
        ]
      },
      {
        title: 'Vulnerability Classification & Severity',
        explanation: 'Smart contract vulnerabilities are classified: Critical (direct fund loss, >$1M risk), High (fund loss under specific conditions), Medium (griefing, DoS, economic inefficiency), Low (best practices, gas optimization). Informational (code quality). Each finding needs a clear proof-of-concept and remediation.',
        whyMatters: 'Proper severity classification determines how urgently fixes are needed. Over-classifying wastes development time. Under-classifying leaves critical vulnerabilities unfixed. SOC teams use audit severity to prioritize monitoring resources.',
        commonMistakes: [
          'Classifying all findings as "Critical" to seem thorough',
          'Not providing proof-of-concept exploits for high-severity findings',
          'Ignoring informational findings that compound into real vulnerabilities',
          'Not tracking finding remediation status post-audit'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-smart-contract-audit',
        title: 'Smart Contract Security Audit Lab',
        description: 'Perform a complete security audit of a deliberately vulnerable DeFi protocol. Use automated tools and manual review to identify vulnerabilities, classify severity, and write a professional audit report.',
        difficulty: 'advanced',
        estimatedTime: '90 min',
        steps: [
          { instruction: 'Run automated analysis tools on the target contract', details: 'Execute Slither and Mythril. Collect and deduplicate findings from both tools.' },
          { instruction: 'Perform manual review focusing on business logic and access control', details: 'Read every function. Map the access control matrix. Identify logic flaws automated tools missed.' },
          { instruction: 'Write proof-of-concept exploits for high-severity findings', details: 'Create test scripts that demonstrate each critical/high vulnerability is exploitable.' },
          { instruction: 'Produce a professional audit report', details: 'Write a structured report with executive summary, methodology, findings with severity, PoCs, and remediation recommendations.' }
        ]
      }
    ]
  },
  {
    id: 'dao-governance-security',
    number: 15,
    title: 'DAO Governance & Voting Security',
    subtitle: 'When Democracy Gets Exploited',
    description: 'Analyze the security of decentralized governance systems — governance token attacks, flash loan voting, proposal manipulation, and timelock bypass. Understand how DAOs make decisions and how those decisions can be subverted.',
    duration: '3-4 hours',
    concepts: [
      {
        title: 'Governance Attack Vectors',
        explanation: 'DAO governance attacks: (1) Flash loan voting — borrow tokens, vote, return tokens in one transaction, (2) Proposal front-running — monitoring governance proposals and executing counter-strategies, (3) Governance takeover — accumulating enough tokens to pass malicious proposals, (4) Timelock exploitation — finding windows between proposal passage and execution.',
        whyMatters: 'Governance controls protocol parameters: fee structures, contract upgrades, treasury management. A governance attack can be more devastating than a smart contract exploit because it happens through "legitimate" channels and may not trigger security alerts.',
        commonMistakes: [
          'Not monitoring governance forums for suspicious proposals',
          'Assuming token-weighted voting is inherently fair',
          'Not implementing vote-escrow mechanisms to prevent flash loan voting',
          'Ignoring that governance is often controlled by a small number of whale addresses'
        ]
      },
      {
        title: 'Timelock & Multi-sig Governance Security',
        explanation: 'Timelocks delay execution of governance decisions (typically 24-48 hours), giving the community time to react to malicious proposals. Multi-sig wallets require M-of-N signers for critical operations. Combined, they provide defense-in-depth for governance actions.',
        whyMatters: 'Timelock monitoring is a key SOC function for DeFi security teams. Detecting suspicious proposals during the timelock period enables intervention. Multi-sig health monitoring ensures no single compromised key can execute critical changes.',
        commonMistakes: [
          'Setting timelocks too short (not enough time to detect and respond)',
          'Not monitoring timelock queued transactions',
          'Having all multi-sig keys held by the same team/entity',
          'Not having an emergency bypass mechanism for critical security patches'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-governance-attack-sim',
        title: 'DAO Governance Attack Simulation',
        description: 'Simulate governance attacks on a test DAO — execute a flash loan voting attack, detect suspicious proposals in timelock, and implement governance security controls.',
        difficulty: 'advanced',
        estimatedTime: '55 min',
        steps: [
          { instruction: 'Execute a flash loan governance attack on a test DAO', details: 'Borrow governance tokens, create a malicious proposal, vote with borrowed power, return tokens.' },
          { instruction: 'Implement flash loan vote prevention', details: 'Add vote checkpointing that requires token holding before the proposal snapshot.' },
          { instruction: 'Monitor timelock for suspicious queued transactions', details: 'Set up alerts for timelock-queued transactions that match suspicious patterns.' },
          { instruction: 'Design a governance security monitoring framework', details: 'Define what governance events to monitor, alert thresholds, and response procedures.' }
        ]
      }
    ]
  },
  {
    id: 'zero-knowledge-proofs',
    number: 16,
    title: 'Zero-Knowledge Proofs & Privacy Technologies',
    subtitle: 'Proving Without Revealing',
    description: 'Understand zero-knowledge proofs (zk-SNARKs, zk-STARKs) — the cryptographic foundation for blockchain privacy and scalability. Learn how ZK rollups work, how Tornado Cash uses ZK for privacy, and the security implications of ZK circuits.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'What are Zero-Knowledge Proofs?',
        explanation: 'A zero-knowledge proof allows one party (prover) to prove to another (verifier) that a statement is true without revealing any information beyond the validity of the statement itself. Example: proving you know a password without revealing the password.',
        whyMatters: 'ZK proofs are transforming blockchain: ZK rollups for scalability (zkSync, StarkNet), ZK for privacy (Zcash, Tornado Cash), ZK for identity (age verification without revealing age). Understanding ZK is essential for next-generation blockchain security.',
        commonMistakes: [
          'Thinking ZK proofs are only for privacy (they\'re also for scalability)',
          'Not understanding the trust assumptions of zk-SNARKs (toxic waste/trusted setup)',
          'Ignoring that ZK circuit bugs are extremely difficult to detect',
          'Assuming ZK makes everything private (it makes specific statements provable)'
        ]
      },
      {
        title: 'ZK Rollups & Layer 2 Security',
        explanation: 'ZK rollups batch hundreds of transactions off-chain, generate a ZK proof of validity, and post the proof to the L1 chain. This provides L1 security with L2 throughput. Key difference from Optimistic rollups: ZK provides cryptographic validity proofs vs fraud proofs.',
        whyMatters: 'ZK rollups are becoming the dominant scaling solution. SOC teams must understand L2 security models — what happens if the sequencer is compromised, how forced exits work, and how to monitor L2 bridge contracts.',
        commonMistakes: [
          'Assuming L2 security equals L1 security (different trust assumptions)',
          'Not monitoring L2 sequencer health and censorship resistance',
          'Ignoring data availability requirements for ZK rollup security',
          'Not understanding forced exit mechanisms for user fund protection'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-zk-proof-demo',
        title: 'Zero-Knowledge Proof Demonstration Lab',
        description: 'Implement a simple ZK proof circuit, understand the proof generation/verification cycle, and analyze the security properties of ZK systems.',
        difficulty: 'advanced',
        estimatedTime: '60 min',
        steps: [
          { instruction: 'Implement a simple ZK proof: prove knowledge of a number whose hash equals a known value', details: 'Write a ZK circuit that takes a secret input, hashes it, and proves the hash matches without revealing the input.' },
          { instruction: 'Generate and verify a ZK proof', details: 'Run the proof generation and verification steps. Observe proof size and verification time.' },
          { instruction: 'Attempt to generate a false proof and observe rejection', details: 'Try to prove knowledge of a wrong number. Verify that the proof system correctly rejects the false proof.' },
          { instruction: 'Analyze ZK rollup security architecture', details: 'Map the trust assumptions, data availability requirements, and failure modes of a ZK rollup design.' }
        ]
      }
    ]
  },
  {
    id: 'blockchain-forensics-advanced',
    number: 17,
    title: 'Advanced Blockchain Forensics & Law Enforcement',
    subtitle: 'Digital Evidence on an Immutable Ledger',
    description: 'Advanced forensic techniques for blockchain — cross-chain tracing, de-anonymization through timing analysis, dust attacks for address linking, and preparing blockchain evidence for court proceedings.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'Cross-Chain Forensic Tracing',
        explanation: 'Funds moved across chains via bridges, atomic swaps, or centralized exchanges create forensic challenges. Tracing requires: bridge transaction correlation (lock on chain A → mint on chain B), exchange deposit/withdrawal matching, and timing analysis across different block times.',
        whyMatters: 'Sophisticated criminals use cross-chain movement to break the trace. Lazarus Group routinely moves stolen funds through 5+ chains before cashing out. Cross-chain tracing requires specialized tooling and knowledge of bridge mechanics.',
        commonMistakes: [
          'Stopping the trace when funds move to a different chain',
          'Not understanding different bridge architectures and their forensic implications',
          'Relying on a single analytics provider (each has different cross-chain coverage)',
          'Not correlating timestamps across chains with different block times'
        ]
      },
      {
        title: 'Preparing Blockchain Evidence for Legal Proceedings',
        explanation: 'Blockchain evidence for court requires: chain of custody documentation, hash verification of all referenced transactions, expert witness capability to explain blockchain concepts, and addressing defense arguments about address ownership attribution.',
        whyMatters: 'Blockchain evidence is increasingly used in criminal and civil proceedings. Proper evidence preparation determines whether cases succeed. SOC analysts may be called as expert witnesses to explain on-chain analysis.',
        commonMistakes: [
          'Not maintaining chain of custody for analysis artifacts',
          'Using block explorer screenshots instead of node-verified data',
          'Not anticipating defense arguments about shared wallet ownership',
          'Assuming courts understand blockchain — expert testimony must be accessible'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-advanced-forensics',
        title: 'Advanced Blockchain Forensics Lab',
        description: 'Trace a multi-chain exploitation from initial exploit through cross-chain laundering to exchange deposit. Prepare a court-admissible forensic report.',
        difficulty: 'advanced',
        estimatedTime: '80 min',
        steps: [
          { instruction: 'Trace exploit funds from Ethereum through a bridge to Polygon', details: 'Identify bridge transaction, correlate lock/mint events, and continue tracing on the destination chain.' },
          { instruction: 'Apply timing analysis to de-anonymize mixer usage', details: 'Correlate deposit and withdrawal timestamps from a mixer. Identify statistical linkages.' },
          { instruction: 'Identify exchange deposit and prepare freeze request', details: 'Detect exchange address interaction. Prepare a formal request with transaction evidence chain.' },
          { instruction: 'Write a court-admissible forensic report', details: 'Create a report with methodology, evidence chain, conclusions, and expert witness statements.' }
        ]
      }
    ]
  },
  {
    id: 'blockchain-enterprise-integration',
    number: 18,
    title: 'Enterprise Blockchain & Secure Architecture',
    subtitle: 'Blockchain in the Enterprise SOC',
    description: 'Integrate blockchain security into enterprise SOC operations — monitoring corporate crypto treasury, securing enterprise blockchain deployments (Hyperledger, Quorum), and building a unified security posture that covers both traditional and blockchain assets.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'Enterprise Blockchain vs Public Blockchain Security',
        explanation: 'Enterprise blockchains (Hyperledger Fabric, R3 Corda, Quorum) use permissioned networks with known validators. Security model is fundamentally different: no 51% attacks, but insider threats, MSP compromise, and endorsement policy bypass become primary risks.',
        whyMatters: 'Many enterprises deploy private blockchains for supply chain, trade finance, and identity. SOC teams must understand that permissioned blockchain security looks more like traditional enterprise security (access control, audit logging) than public blockchain security.',
        commonMistakes: [
          'Applying public blockchain threat models to enterprise blockchains',
          'Not implementing proper MSP (Membership Service Provider) security',
          'Ignoring that enterprise blockchain nodes need traditional security (patching, hardening)',
          'Not logging and monitoring channel access and chaincode invocations'
        ]
      },
      {
        title: 'Unified SOC: Traditional + Blockchain Monitoring',
        explanation: 'A modern enterprise SOC must monitor both traditional infrastructure AND blockchain assets. This requires: integrating blockchain monitoring tools with existing SIEM, creating unified alert classification, training analysts on blockchain-specific threats, and establishing blockchain IR playbooks.',
        whyMatters: 'As enterprises adopt blockchain (custody services, tokenized assets, DeFi treasury management), the SOC must expand coverage. A blind spot in blockchain monitoring is a gap in the organization\'s security posture.',
        commonMistakes: [
          'Treating blockchain security as a separate team (it needs SOC integration)',
          'Not training traditional SOC analysts on blockchain fundamentals',
          'Running blockchain monitoring tools without SIEM integration',
          'Not having blockchain-specific entries in the incident response plan'
        ]
      }
    ],
    labs: [
      {
        id: 'lab-enterprise-blockchain-soc',
        title: 'Enterprise Blockchain SOC Integration Lab',
        description: 'Integrate blockchain monitoring into an enterprise SOC — configure alerts, create unified dashboards, and establish blockchain IR procedures alongside traditional security operations.',
        difficulty: 'advanced',
        estimatedTime: '65 min',
        steps: [
          { instruction: 'Configure blockchain event forwarding to SIEM', details: 'Set up log ingestion for blockchain node events, smart contract interactions, and wallet activity.' },
          { instruction: 'Create unified alert classification for blockchain + traditional threats', details: 'Map blockchain incident types to existing severity classifications. Add blockchain-specific categories.' },
          { instruction: 'Build a blockchain security monitoring dashboard', details: 'Create a dashboard showing wallet balances, contract interactions, bridge activity, and compliance metrics.' },
          { instruction: 'Develop and test a blockchain IR playbook', details: 'Write step-by-step response procedures for: wallet compromise, smart contract exploit, and bridge anomaly.' }
        ]
      }
    ]
  }
];
