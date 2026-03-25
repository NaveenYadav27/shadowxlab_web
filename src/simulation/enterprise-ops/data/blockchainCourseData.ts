// SHADOWXLAB — Blockchain + Cybersecurity Hybrid Course Data
// 18-module comprehensive course: blockchain fundamentals + security operations

import { Module } from './itsmCourseData';

function labStep(id: string, title: string, instruction: string, action: string, validation: string, hint?: string) {
  return { id, title, instruction, action, validation, ...(hint ? { hint } : {}) };
}

function lab(id: string, title: string, scenario: string, difficulty: 'beginner' | 'intermediate' | 'advanced', duration: string, objectives: string[], steps: ReturnType<typeof labStep>[], auditorQuestions: string[], realWorldInsight: string, grcConnection: string) {
  return { id, title, scenario, duration, difficulty, objectives, steps, auditorQuestions, realWorldInsight, grcConnection };
}

export const blockchainCourse: Module[] = [
  // ── SECTION 1: BLOCKCHAIN FOUNDATIONS (Modules 1-4) ──
  {
    id: 'blockchain-fundamentals',
    number: 1,
    title: 'Blockchain Architecture & Foundations',
    subtitle: 'Distributed Ledger Technology from First Principles',
    description: 'Understand the core architecture of blockchain networks — cryptographic hash functions, Merkle trees, consensus mechanisms, and the immutable ledger model.',
    duration: '4-5 hours',
    concepts: [
      {
        title: 'What is a Blockchain?',
        explanation: 'A blockchain is a distributed, append-only ledger where each block contains a cryptographic hash of the previous block, a timestamp, and transaction data. This chain structure makes retroactive modification computationally impractical.',
        whyMatters: 'Security analysts must understand blockchain\'s immutability guarantees to assess threat models accurately. "Immutable" doesn\'t mean "unhackable" — it means the ledger resists tampering, but wallets, bridges, and smart contracts are vulnerable.',
        commonMistakes: ['Assuming blockchain = cryptocurrency', 'Believing blockchain is inherently secure', 'Confusing decentralization with anonymity', 'Not understanding 51% attacks can rewrite history']
      },
      {
        title: 'Cryptographic Hash Functions in Blockchain',
        explanation: 'SHA-256 (Bitcoin) and Keccak-256 (Ethereum) produce fixed-length outputs from any input. Key properties: deterministic, pre-image resistant, collision resistant, and avalanche effect.',
        whyMatters: 'Hash function weaknesses directly compromise blockchain integrity. SOC analysts investigating crypto incidents need to understand hash-based verification.',
        commonMistakes: ['Thinking hashing is encryption', 'Not understanding birthday attack probability', 'Ignoring quantum computing threat to hash functions', 'Confusing hash rate with network security']
      },
      {
        title: 'Consensus Mechanisms: PoW vs PoS vs BFT',
        explanation: 'Proof of Work: miners compete to solve computational puzzles. Proof of Stake: validators lock tokens as collateral. Byzantine Fault Tolerance: voting-based finality. Each has different attack surfaces.',
        whyMatters: 'The consensus mechanism determines attack vectors. PoW: 51% attacks. PoS: nothing-at-stake. BFT: <1/3 malicious nodes. Security assessments must match the consensus model.',
        commonMistakes: ['Assuming PoS is simply "better" than PoW', 'Not considering economic attack costs', 'Ignoring validator centralization in PoS', 'Confusing probabilistic vs deterministic finality']
      },
      {
        title: 'Merkle Trees & Transaction Verification',
        explanation: 'Merkle trees organize transactions into a binary tree of hashes. The root hash summarizes all transactions in a block, enabling Simple Payment Verification (SPV).',
        whyMatters: 'Merkle proofs are essential for forensic analysis — verifying transaction inclusion without downloading the entire blockchain.',
        commonMistakes: ['Not understanding Merkle proofs for efficient verification', 'Confusing Merkle roots with block hashes', 'Ignoring SPV security limitations', 'Not considering Merkle tree attacks on light clients']
      }
    ],
    keyTerms: [
      { term: 'Block', definition: 'Container of transactions with a hash linking to the previous block' },
      { term: 'Nonce', definition: 'Number used once — miners vary this to find valid block hashes' },
      { term: 'Genesis Block', definition: 'The first block in a blockchain — hardcoded, no previous hash' },
      { term: 'Merkle Root', definition: 'Root hash of the Merkle tree summarizing all block transactions' },
      { term: 'Finality', definition: 'Point at which a transaction is considered irreversible' },
      { term: 'Fork', definition: 'Divergence in the blockchain — can be soft (backward-compatible) or hard' }
    ],
    labs: [
      lab('lab-hash-chain', 'Blockchain Hash Chain Verification', 'Build a mini blockchain, compute SHA-256 hashes, link blocks, and demonstrate tamper detection.', 'beginner', '45 min',
        ['Generate and verify cryptographic hashes', 'Chain blocks using previous-hash linkage', 'Detect tampering through hash cascade failure', 'Implement Merkle tree verification'],
        [
          labStep('s1', 'Generate Block Hashes', 'Create a genesis block with timestamp, nonce, and transaction list', 'Use Python hashlib to compute SHA-256 hash of the genesis block data', 'Genesis block hash is computed and recorded'),
          labStep('s2', 'Chain Blocks Together', 'Link 5 blocks using previous-hash linkage', 'Each new block includes the hash of the previous block in its header', 'Chain of 5 blocks with valid hash links verified'),
          labStep('s3', 'Tamper Detection', 'Modify Block 2 data and observe hash cascade failure', 'Change a single character in Block 2 transaction data and recompute hashes', 'All blocks after Block 2 show invalid hash links', 'A single bit change cascades through all subsequent blocks'),
          labStep('s4', 'Merkle Tree Verification', 'Build a Merkle tree from 8 transactions and verify a Merkle proof', 'Construct binary hash tree, generate proof path for transaction #5', 'Merkle proof verifies transaction inclusion with O(log n) hashes')
        ],
        ['How does hash linkage prevent retroactive modification?', 'What is the computational cost of altering a block deep in the chain?', 'How does Merkle verification reduce bandwidth for light clients?'],
        'Every blockchain explorer you use relies on these exact hash verification mechanisms.',
        'Blockchain integrity verification maps to NIST CSF Protect function — ensuring data integrity in distributed systems.'
      ),
      lab('lab-consensus-sim', 'Consensus Mechanism Simulation', 'Simulate PoW mining, PoS validator selection, and BFT voting rounds.', 'intermediate', '60 min',
        ['Simulate PoW with adjustable difficulty', 'Model PoS validator selection', 'Demonstrate 51% attack feasibility', 'Compare finality characteristics'],
        [
          labStep('s1', 'PoW Mining Simulation', 'Write a mining loop that finds nonces producing hashes below a target', 'Implement mining with difficulty levels 1-5, measure computational cost', 'Mining succeeds at each difficulty level with measured hash attempts'),
          labStep('s2', 'PoS Validator Selection', 'Model stake-weighted random validator selection', 'Create validator set with varying stakes, run 1000 selection rounds', 'Selection frequency correlates with stake proportion'),
          labStep('s3', '51% Attack Demonstration', 'Introduce a majority-hash-power attacker in PoW simulation', 'Simulate chain reorganization with attacker controlling 51% of hash power', 'Attacker successfully double-spends by reorganizing the chain'),
          labStep('s4', 'Finality Comparison', 'Compare blocks-to-finality across consensus mechanisms', 'Measure probabilistic finality (PoW) vs deterministic finality (BFT)', 'Documented trade-offs between finality speed and security guarantees')
        ],
        ['Why is PoW energy-intensive and how does that relate to security?', 'What economic incentives prevent PoS validators from cheating?', 'How many malicious nodes can BFT tolerate?'],
        'Bitcoin processes ~7 TPS with PoW. Solana achieves 65,000 TPS with PoH+PoS. The consensus choice defines everything.',
        'Consensus mechanism selection maps to ISO 27001 risk assessment — choosing security controls based on threat model and risk appetite.'
      )
    ],
    assessmentQuestions: [
      { question: 'A blockchain block\'s hash includes the previous block\'s hash. If Block 5 is tampered with, which blocks are affected?', options: ['Only Block 5', 'Blocks 5 and 6', 'All blocks from 5 onward', 'No blocks — hashes are independent'], correctIndex: 2, explanation: 'Changing Block 5 invalidates its hash, which is embedded in Block 6\'s header, cascading through all subsequent blocks.' },
      { question: 'A PoS network has 100 validators. 34 collude to approve fraudulent transactions. In a BFT consensus, what happens?', options: ['Fraudulent transactions are finalized because 34% > 33%', 'The network halts because it cannot reach consensus', 'Honest validators automatically slash the colluders', 'The network forks into two valid chains'], correctIndex: 0, explanation: 'BFT tolerates up to 1/3 malicious nodes. With 34/100 (>33.3%), the threshold is breached and byzantine behavior can corrupt consensus.' }
    ]
  },
  {
    id: 'crypto-wallets-keys',
    number: 2,
    title: 'Cryptographic Keys, Wallets & Identity',
    subtitle: 'Public Key Infrastructure in Blockchain',
    description: 'Master the cryptographic identity layer — ECDSA key pairs, wallet types (hot/cold/hardware/multisig), HD wallet derivation, and address generation.',
    duration: '3-4 hours',
    concepts: [
      { title: 'ECDSA Key Pairs & Digital Signatures', explanation: 'Blockchain uses ECDSA with secp256k1. Private key → Public key → Address. Signing proves ownership without revealing the private key.', whyMatters: 'Private key theft = complete asset loss with no recourse. SOC analysts must understand the key hierarchy to trace compromise vectors.', commonMistakes: ['Storing private keys in plaintext', 'Confusing wallet address with public key', 'Not understanding private key recovery is impossible', 'Ignoring quantum threat to ECDSA'] },
      { title: 'Wallet Architecture: Hot, Cold, Hardware, Multisig', explanation: 'Hot: connected, convenient, vulnerable. Cold: air-gapped, secure. Hardware: dedicated secure elements. Multisig: M-of-N signatures for organizational security.', whyMatters: 'Wallet type determines attack surface. Hot wallets: malware/phishing targets. Hardware: supply-chain attacks. Multisig: prevents single-point-of-failure.', commonMistakes: ['Using hot wallets for large holdings', 'Not verifying hardware wallet authenticity', 'Multisig keys on same device', 'No key ceremony procedures'] },
      { title: 'HD Wallets & BIP-39 Seed Phrases', explanation: 'HD wallets derive unlimited key pairs from a single seed. BIP-39 converts seed to 12/24-word mnemonic. One seed = infinite addresses.', whyMatters: 'Seed phrase compromise exposes ALL derived addresses. Social engineering targeting seed phrases is the most common crypto theft vector.', commonMistakes: ['Storing seed phrases digitally', 'Not understanding seed = all keys', 'Using predictable passphrases', 'Not testing recovery before storing value'] }
    ],
    keyTerms: [
      { term: 'ECDSA', definition: 'Elliptic Curve Digital Signature Algorithm — cryptographic signing used in blockchain' },
      { term: 'secp256k1', definition: 'The specific elliptic curve used by Bitcoin and Ethereum for key generation' },
      { term: 'Hot Wallet', definition: 'Cryptocurrency wallet connected to the internet — convenient but vulnerable' },
      { term: 'Cold Storage', definition: 'Offline key storage — air-gapped from the internet for maximum security' },
      { term: 'Multisig', definition: 'Multi-signature wallet requiring M-of-N approvals for transactions' },
      { term: 'BIP-39', definition: 'Standard for converting seeds to human-readable mnemonic phrases' }
    ],
    labs: [
      lab('lab-key-gen', 'Cryptographic Key Generation & Wallet Lab', 'Generate ECDSA key pairs, derive addresses, sign/verify transactions, and simulate seed phrase recovery.', 'intermediate', '50 min',
        ['Generate ECDSA key pairs', 'Sign and verify transactions', 'Implement BIP-39 mnemonic generation', 'Demonstrate seed phrase blast radius'],
        [
          labStep('s1', 'Generate Key Pair', 'Generate an ECDSA key pair using secp256k1', 'Use Python ecdsa library to derive public key and Ethereum-style address', 'Key pair generated with valid address derivation'),
          labStep('s2', 'Sign & Verify', 'Sign a transaction message and verify the signature', 'Create sample transaction, sign with private key, verify with public key', 'Signature verification succeeds; tampered message fails verification'),
          labStep('s3', 'BIP-39 Mnemonic', 'Implement mnemonic generation', 'Generate entropy, compute checksum, map to BIP-39 wordlist', 'Valid 12-word mnemonic generated and converted back to seed'),
          labStep('s4', 'Blast Radius Analysis', 'Demonstrate seed phrase compromise scope', 'From a single seed, derive 10 addresses and show all are compromised', 'All 10 derived addresses are recoverable from the seed')
        ],
        ['Why is private key recovery mathematically impossible?', 'What is the blast radius of a compromised BIP-39 seed phrase?', 'How does multisig reduce single-point-of-failure risk?'],
        'The 2022 Slope wallet hack exposed private keys stored in plaintext logs — 8,000+ wallets drained instantly.',
        'Key management maps to NIST 800-57 cryptographic key management guidelines.'
      )
    ],
    assessmentQuestions: [
      { question: 'An employee\'s 24-word seed phrase is found in a screenshot on their cloud drive. What is the immediate blast radius?', options: ['Only the wallet that generated the seed phrase', 'All addresses ever derived from that seed across all chains', 'Only addresses with current balances', 'Only the most recently used address'], correctIndex: 1, explanation: 'A BIP-39 seed phrase deterministically derives ALL key pairs. Every address ever generated from it is compromised, regardless of chain or balance.' }
    ]
  },
  {
    id: 'smart-contracts-security',
    number: 3,
    title: 'Smart Contract Architecture & Security',
    subtitle: 'Code is Law — And Code Has Bugs',
    description: 'Understand smart contract execution models, common vulnerability classes (reentrancy, integer overflow, access control), and how $billions have been lost to exploits.',
    duration: '5-6 hours',
    concepts: [
      { title: 'What is a Smart Contract?', explanation: 'Self-executing code deployed on a blockchain. Once deployed, it runs exactly as written — no modifications unless designed with upgrade patterns.', whyMatters: 'Smart contracts manage billions. A single bug can drain an entire protocol. The DAO hack ($60M), Parity freeze ($300M), and Wormhole exploit ($320M) all stemmed from smart contract vulnerabilities.', commonMistakes: ['Assuming contracts can be easily "fixed"', 'Not understanding gas costs', 'Treating smart contracts like traditional software', 'Ignoring contract interaction attack surfaces'] },
      { title: 'Reentrancy Attacks — The DAO Vulnerability', explanation: 'Reentrancy occurs when a contract calls an external contract before updating its own state. The external contract re-enters the original function, draining funds repeatedly.', whyMatters: 'The most infamous smart contract vulnerability. Every SOC analyst in DeFi must recognize reentrancy patterns and the Checks-Effects-Interactions prevention pattern.', commonMistakes: ['Only checking direct reentrancy (cross-function exists)', 'Assuming ReentrancyGuard alone is sufficient', 'Not understanding reentrancy applies to any external call', 'Ignoring cross-contract reentrancy'] },
      { title: 'Access Control & Privilege Escalation', explanation: 'Smart contracts often have admin functions. If access control is misconfigured — missing modifiers, default visibility, unprotected initializers — attackers can assume admin roles.', whyMatters: 'Second most common DeFi exploit vector. Unprotected initialize() functions have led to hundreds of millions in losses.', commonMistakes: ['Leaving functions public when should be internal', 'Not protecting initializers in upgradeable contracts', 'Single admin key controlling treasury', 'No timelock on critical admin operations'] },
      { title: 'Flash Loan Attacks & Oracle Manipulation', explanation: 'Flash loans allow borrowing millions without collateral — if repaid in same transaction. Attackers manipulate on-chain price oracles to exploit protocols relying on spot prices.', whyMatters: 'Flash loan attacks are the signature DeFi exploit. Understanding them requires grasping atomic transactions, oracle design, and liquidity mechanics.', commonMistakes: ['Using on-chain spot prices as oracles', 'Not understanding flash loans eliminate capital requirements', 'Ignoring TWAP oracle alternatives', 'Assuming oracle manipulation requires sustained capital'] }
    ],
    keyTerms: [
      { term: 'Reentrancy', definition: 'Vulnerability where an external call re-enters the calling function before state is updated' },
      { term: 'Flash Loan', definition: 'Uncollateralized loan that must be borrowed and repaid in a single transaction' },
      { term: 'Oracle', definition: 'Service providing external data (prices, events) to smart contracts' },
      { term: 'EVM', definition: 'Ethereum Virtual Machine — the runtime environment for smart contract execution' },
      { term: 'Gas', definition: 'Computational cost unit for executing smart contract operations' },
      { term: 'Proxy Pattern', definition: 'Smart contract upgrade mechanism using a proxy that delegates calls to an implementation contract' }
    ],
    labs: [
      lab('lab-reentrancy', 'Reentrancy Attack Simulation', 'Deploy a vulnerable contract, execute a reentrancy attack, then implement the fix.', 'advanced', '75 min',
        ['Deploy a vulnerable Vault contract', 'Create and execute an attacker contract', 'Document the exploit chain', 'Implement Checks-Effects-Interactions fix'],
        [
          labStep('s1', 'Deploy Vulnerable Contract', 'Deploy a Vault contract with withdraw that sends ETH before updating balance', 'Deploy to local test environment. Fund with test ETH', 'Vault deployed and funded, withdraw function sends ETH before state update'),
          labStep('s2', 'Create Attacker', 'Build a malicious contract with re-entering receive()', 'Attacker receive() calls withdraw() recursively', 'Attacker contract deployed with malicious receive function'),
          labStep('s3', 'Execute Attack', 'Trigger the reentrancy exploit and document the trace', 'Call attacker.attack() and observe recursive drain', 'Vault drained through recursive calls, transaction trace documented'),
          labStep('s4', 'Implement Fix', 'Apply Checks-Effects-Interactions pattern', 'Update balance BEFORE sending ETH, add ReentrancyGuard', 'Attack no longer works — balance updated before external call')
        ],
        ['Why does updating state before external calls prevent reentrancy?', 'Can reentrancy occur across different functions in the same contract?', 'How does ReentrancyGuard work under the hood?'],
        'The DAO hack in 2016 exploited this exact pattern to steal $60M in ETH, leading to the Ethereum hard fork.',
        'Smart contract vulnerabilities map to OWASP top 10 equivalents — reentrancy is analogous to race conditions in traditional security.'
      ),
      lab('lab-flash-loan', 'Flash Loan Oracle Manipulation', 'Simulate a flash loan attack manipulating an AMM price oracle.', 'advanced', '60 min',
        ['Set up AMM and lending protocol', 'Execute flash loan price manipulation', 'Implement TWAP oracle as fix', 'Document attack for SOC incident report'],
        [
          labStep('s1', 'Setup Environment', 'Create simplified AMM pool and lending protocol using it as oracle', 'Deploy AMM with token pair, lending protocol reads AMM spot price', 'Both contracts deployed, lending protocol uses AMM price for collateral ratios'),
          labStep('s2', 'Flash Loan Attack', 'Execute flash loan to manipulate AMM price', 'Borrow → trade to move price → exploit lending → repay, all in one tx', 'Lending protocol exploited at manipulated price, funds extracted'),
          labStep('s3', 'Implement TWAP Fix', 'Replace spot price with time-weighted average', 'Add TWAP oracle that averages price over multiple blocks', 'Single-transaction manipulation no longer affects lending protocol'),
          labStep('s4', 'Incident Report', 'Create SOC-grade incident report for the exploit', 'Document timeline, transaction trace, root cause, and remediation', 'Professional incident report produced with all required elements')
        ],
        ['Why can\'t TWAP oracles be manipulated in a single transaction?', 'What is the role of Chainlink in preventing oracle manipulation?', 'How should SOC teams monitor for flash loan attack patterns?'],
        'Cream Finance lost $130M to a flash loan oracle manipulation attack in October 2021.',
        'Oracle security maps to supply chain risk management — ensuring trusted data feeds for critical business decisions.'
      )
    ],
    assessmentQuestions: [
      { question: 'A DeFi lending protocol uses an AMM\'s spot price as its oracle. An attacker takes a flash loan of $50M. What is the most likely attack vector?', options: ['Drain the flash loan provider by not repaying', 'Manipulate the AMM price to borrow at inflated collateral values', 'Front-run other users\' transactions for MEV extraction', 'Perform a Sybil attack on the lending protocol\'s governance'], correctIndex: 1, explanation: 'Flash loans enable single-transaction price manipulation. The attacker trades to move the AMM price, borrows at inflated values from the lending protocol, then repays the flash loan — profiting from the difference.' }
    ]
  },
  {
    id: 'defi-protocols-security',
    number: 4,
    title: 'DeFi Protocol Security & Risk Analysis',
    subtitle: 'Decentralized Finance Attack Surfaces',
    description: 'Analyze the security architecture of major DeFi protocol types — AMMs, lending protocols, bridges, and yield aggregators.',
    duration: '4-5 hours',
    concepts: [
      { title: 'AMM Mechanics & Security Risks', explanation: 'AMMs use mathematical formulas (x*y=k) instead of order books. Risks: impermanent loss, sandwich attacks, MEV extraction, and pool manipulation.', whyMatters: 'AMMs hold billions in TVL and are primary targets for MEV bots. Understanding the constant product formula is essential for analyzing DeFi exploits.', commonMistakes: ['Not understanding impermanent loss', 'Ignoring sandwich attack risks', 'Assuming higher APY means better returns', 'Not considering smart contract risk alongside financial risk'] },
      { title: 'Cross-Chain Bridge Vulnerabilities', explanation: 'Bridges transfer assets between blockchains using lock-and-mint mechanisms. Highest-value targets: Ronin ($625M), Wormhole ($320M), Nomad ($190M).', whyMatters: 'Bridge exploits are the largest single losses in crypto history. They combine smart contract risk, validator trust, and cross-chain complexity.', commonMistakes: ['Trusting bridge security without auditing validators', 'Not understanding wrapped token counterparty risk', 'Ignoring bridges as single points of failure', 'Not monitoring bridge contract upgrades'] }
    ],
    keyTerms: [
      { term: 'TVL', definition: 'Total Value Locked — aggregate value of assets deposited in a DeFi protocol' },
      { term: 'AMM', definition: 'Automated Market Maker — algorithmic trading using liquidity pools instead of order books' },
      { term: 'Impermanent Loss', definition: 'Unrealized loss from providing liquidity when token prices diverge' },
      { term: 'MEV', definition: 'Miner/Maximal Extractable Value — profit from transaction ordering' },
      { term: 'Bridge', definition: 'Protocol enabling asset transfer between different blockchains' },
      { term: 'Sandwich Attack', definition: 'Front-running and back-running a victim\'s trade to extract value' }
    ],
    labs: [
      lab('lab-defi-risk', 'DeFi Protocol Risk Assessment', 'Perform a structured security risk assessment of a DeFi protocol.', 'intermediate', '55 min',
        ['Review smart contract audit reports', 'Analyze admin key controls', 'Evaluate oracle dependencies', 'Produce SOC-grade risk assessment'],
        [
          labStep('s1', 'Audit Report Review', 'Review a protocol\'s smart contract audit findings', 'Identify findings by severity, assess which were fixed vs accepted', 'Audit findings categorized by severity with remediation status'),
          labStep('s2', 'Admin Key Analysis', 'Map the key hierarchy and governance controls', 'Identify who can upgrade, pause, or change parameters. Check for multisig', 'Complete admin key map with multisig and timelock status'),
          labStep('s3', 'Oracle Dependency Evaluation', 'Assess flash loan attack feasibility based on oracle design', 'Identify oracle sources, check for TWAP or Chainlink usage', 'Oracle risk assessment with manipulation feasibility rating'),
          labStep('s4', 'Risk Assessment Report', 'Consolidate into a risk matrix', 'Create likelihood × impact scoring for all identified risks', 'Complete risk matrix with recommended monitoring controls')
        ],
        ['What is the difference between audited and secure?', 'How does admin key centralization create systemic risk?', 'What oracle design is most resistant to manipulation?'],
        'Even audited protocols get exploited — but audit coverage reduces the probability by 80%+.',
        'DeFi risk assessment maps to vendor risk management and third-party risk frameworks in GRC.'
      )
    ],
    assessmentQuestions: [
      { question: 'A cross-chain bridge uses 5 validators with a 3-of-5 multisig. An attacker compromises 3 validator keys. What can they do?', options: ['Nothing — the bridge contract has additional security checks', 'Approve fraudulent withdrawals, minting unbacked tokens on the destination chain', 'Only view pending bridge transactions without executing them', 'Temporarily pause the bridge until governance intervenes'], correctIndex: 1, explanation: 'With 3-of-5 multisig control, the attacker meets the signing threshold and can approve arbitrary messages, minting tokens without corresponding locked assets — exactly how the Ronin bridge was exploited for $625M.' }
    ]
  },
  // ── SECTION 2: BLOCKCHAIN + NETWORKING (Modules 5-8) ──
  {
    id: 'blockchain-networking',
    number: 5,
    title: 'Blockchain Network Architecture & P2P Protocols',
    subtitle: 'Network-Level Security for Distributed Ledgers',
    description: 'Understand how blockchain nodes communicate — P2P gossip protocols, node discovery, mempool management, and network-layer attacks.',
    duration: '4-5 hours',
    concepts: [
      { title: 'P2P Network Topology & Node Discovery', explanation: 'Blockchain networks use P2P gossip protocols. Node discovery uses DHT or DNS seeds. Every node is both client and server — no central point to take down.', whyMatters: 'Eclipse attacks isolate nodes from honest peers. Understanding P2P topology is essential for detecting network-layer blockchain attacks.', commonMistakes: ['Assuming P2P is immune to MitM', 'Not understanding eclipse attacks', 'Ignoring ISP-level traffic censorship', 'Not considering node diversity for security'] },
      { title: 'Mempool Analysis & MEV', explanation: 'The mempool is unconfirmed transactions\' waiting room. Miners can reorder/exclude transactions for profit — this is MEV. Front-running and sandwich attacks exploit mempool visibility.', whyMatters: 'MEV is a $600M+ annual market directly impacting transaction security. SOC analysts must understand mempool dynamics to detect front-running.', commonMistakes: ['Assuming transaction order is fair', 'Not understanding public mempools expose trade intent', 'Ignoring private relays as protection', 'Not monitoring sandwich attacks on institutional positions'] },
      { title: 'Eclipse Attacks & Network Partitioning', explanation: 'Eclipse attacks surround a target node with attacker-controlled peers, isolating it. The victim sees only attacker-crafted blocks, enabling double-spending.', whyMatters: 'Eclipse attacks are practical on Bitcoin and Ethereum. Node operators must implement peer diversity and anomaly detection.', commonMistakes: ['Default peer settings with no diversity', 'Not monitoring peer connection patterns', 'Assuming firewalls prevent eclipse attacks', 'Not implementing outbound connection randomization'] }
    ],
    keyTerms: [
      { term: 'Gossip Protocol', definition: 'P2P communication method where nodes randomly share information with neighbors' },
      { term: 'DHT', definition: 'Distributed Hash Table — decentralized lookup system for node discovery' },
      { term: 'Mempool', definition: 'Memory pool of unconfirmed transactions waiting to be included in a block' },
      { term: 'Eclipse Attack', definition: 'Network attack that isolates a node by surrounding it with malicious peers' },
      { term: 'Front-running', definition: 'Inserting a transaction ahead of a known pending transaction for profit' }
    ],
    labs: [
      lab('lab-p2p-analysis', 'Blockchain P2P Network Analysis', 'Monitor P2P traffic, analyze connectivity patterns, detect eclipse indicators, implement peer diversity.', 'intermediate', '60 min',
        ['Capture P2P protocol messages', 'Map peer connections and identify clustering', 'Simulate eclipse attack', 'Implement mitigations'],
        [
          labStep('s1', 'Protocol Capture', 'Capture blockchain P2P protocol messages', 'Observe node handshake, version exchange, block propagation', 'P2P messages captured and protocol flow documented'),
          labStep('s2', 'Peer Graph Mapping', 'Visualize peer connections and identify suspicious clustering', 'Map peer IPs to ASNs and geographic locations', 'Peer graph shows connection diversity metrics'),
          labStep('s3', 'Eclipse Simulation', 'Simulate eclipse attack on a test node', 'Flood test node with attacker-controlled connections', 'Eclipsed node\'s blockchain view diverges from honest network'),
          labStep('s4', 'Implement Defenses', 'Configure peer diversity and connection limits', 'Set per-subnet connection limits, add trusted seed nodes', 'Eclipse attack mitigations verified and documented')
        ],
        ['How does peer diversity prevent eclipse attacks?', 'What network metrics indicate a potential eclipse attack?', 'How does transaction propagation speed affect MEV opportunities?'],
        'In 2018, researchers demonstrated practical eclipse attacks against Ethereum nodes requiring only 2 machines.',
        'P2P network security maps to network segmentation and monitoring controls in enterprise security frameworks.'
      )
    ],
    assessmentQuestions: [
      { question: 'An attacker establishes 50 peer connections to your Bitcoin node. All connections originate from the same /16 subnet. What type of attack is this likely?', options: ['DDoS attack on the node\'s bandwidth', 'Eclipse attack attempting to isolate the node from honest peers', 'Sybil attack on the consensus mechanism', 'Man-in-the-middle attack on transaction data'], correctIndex: 1, explanation: 'Same-subnet peer flooding is a classic eclipse attack indicator. The attacker aims to become the node\'s only source of blockchain data, enabling double-spend attacks against the isolated node.' }
    ]
  },
  {
    id: 'blockchain-dns-bgp',
    number: 6,
    title: 'DNS, BGP & Infrastructure Attacks on Blockchain',
    subtitle: 'How Traditional Network Attacks Target Crypto',
    description: 'Analyze how BGP hijacking, DNS poisoning, and DDoS are weaponized against blockchain infrastructure.',
    duration: '3-4 hours',
    concepts: [
      { title: 'BGP Hijacking Against Mining Pools & Validators', explanation: 'BGP hijacking reroutes traffic through attacker routers — redirecting mining pool traffic, intercepting validator communications, or MitM-ing RPC connections.', whyMatters: 'Real BGP attacks have targeted crypto. The 2018 Amazon Route 53 BGP hijack redirected MyEtherWallet traffic, stealing $150K.', commonMistakes: ['Assuming HTTPS prevents BGP attacks', 'Not monitoring BGP feeds', 'No RPKI deployment', 'Ignoring cloud provider BGP security'] },
      { title: 'DNS Attacks on Crypto Frontends', explanation: 'DeFi protocols have web frontends on traditional DNS. DNS hijacking redirects users to phishing sites. BadgerDAO lost $120M through DNS compromise.', whyMatters: 'The frontend is the weakest link: decentralized protocol, centralized DNS. SOC teams must monitor DNS records for crypto properties.', commonMistakes: ['Assuming decentralized protocols have decentralized frontends', 'Not implementing DNSSEC', 'Trusting ENS without contract verification', 'No registrar account MFA'] }
    ],
    keyTerms: [
      { term: 'BGP Hijacking', definition: 'Routing attack that redirects internet traffic through attacker-controlled paths' },
      { term: 'RPKI', definition: 'Resource Public Key Infrastructure — cryptographic validation of BGP route origins' },
      { term: 'DNSSEC', definition: 'DNS Security Extensions — cryptographic authentication of DNS responses' },
      { term: 'ENS', definition: 'Ethereum Name Service — blockchain-native domain naming system' },
      { term: 'RPC Endpoint', definition: 'Remote Procedure Call interface for interacting with blockchain nodes' }
    ],
    labs: [
      lab('lab-infra-attack', 'Blockchain Infrastructure Attack Detection', 'Monitor and detect BGP anomalies, DNS hijacking, and DDoS targeting blockchain infrastructure.', 'intermediate', '55 min',
        ['Set up BGP monitoring', 'Detect DNS hijacking', 'Analyze DDoS patterns', 'Create monitoring playbook'],
        [
          labStep('s1', 'BGP Monitoring', 'Configure BGP feed monitoring for blockchain IP ranges', 'Create alerts for unexpected route announcements or AS path changes', 'BGP monitoring active with anomaly detection rules'),
          labStep('s2', 'DNS Hijack Detection', 'Detect DNS hijacking of a simulated DeFi frontend', 'Monitor DNS records, inject spoofed response, detect the anomaly', 'DNS hijacking detected within monitoring window'),
          labStep('s3', 'DDoS Analysis', 'Analyze DDoS attack patterns targeting RPC endpoints', 'Review traffic logs showing volumetric and app-layer DDoS', 'Attack patterns identified with source characterization'),
          labStep('s4', 'Monitoring Playbook', 'Create blockchain infrastructure monitoring playbook', 'Document detection rules, response procedures, escalation criteria', 'Complete playbook covering BGP, DNS, and DDoS scenarios')
        ],
        ['How does RPKI prevent BGP hijacking?', 'Why is DNSSEC critical for crypto frontends?', 'What makes blockchain RPC endpoints attractive DDoS targets?'],
        'The MyEtherWallet BGP hijack succeeded because Amazon Route 53 did not have RPKI deployed at the time.',
        'Infrastructure protection maps to NIST CSF Protect and Detect functions — network perimeter monitoring and anomaly detection.'
      )
    ],
    assessmentQuestions: [
      { question: 'A DeFi protocol\'s frontend is hosted on a traditional domain. An attacker compromises the domain registrar account. What is the most effective attack?', options: ['Redirect DNS to a cloned frontend that prompts wallet approvals to a drainer contract', 'DDoS the original frontend to cause service disruption', 'Modify the protocol\'s smart contracts through the frontend', 'Intercept and modify users\' private keys'], correctIndex: 0, explanation: 'DNS control redirects users to a malicious frontend that looks identical but requests wallet approvals to attacker contracts. Smart contracts are on-chain and unaffected by DNS. This is exactly how BadgerDAO was exploited for $120M.' }
    ]
  },
  {
    id: 'network-forensics-blockchain',
    number: 7,
    title: 'Network Forensics for Blockchain Transactions',
    subtitle: 'Tracing Transactions Across Networks and Chains',
    description: 'Apply network forensics to blockchain — trace transactions across chains, analyze mixer patterns, identify exchange deposits, correlate on-chain with network indicators.',
    duration: '4-5 hours',
    concepts: [
      { title: 'Transaction Graph Analysis', explanation: 'Every transaction creates a directed graph. Analyzing patterns — fan-out, fan-in, peeling chains, coinjoin — traces fund flows despite pseudonymity.', whyMatters: 'Core skill for blockchain forensics. Law enforcement uses graph analysis to trace stolen funds and identify money laundering patterns.', commonMistakes: ['Assuming blockchain is anonymous (it\'s pseudonymous)', 'Not understanding UTXO vs account tracing', 'Ignoring exchange KYC as de-anonymization', 'Over-relying on automated tools'] },
      { title: 'Mixer & Privacy Protocol Analysis', explanation: 'Mixers (Tornado Cash, Wasabi) break the transaction graph by pooling funds. Pattern analysis, timing correlation, and deposit matching can sometimes de-anonymize usage.', whyMatters: 'OFAC sanctioned Tornado Cash in 2022. SOC analysts must understand mixer mechanics to assess laundering and support compliance.', commonMistakes: ['Assuming mixer usage = criminal activity', 'Not tracking mixer contract interactions', 'Ignoring timing analysis for de-anonymization', 'Not understanding regulatory landscape'] }
    ],
    keyTerms: [
      { term: 'UTXO', definition: 'Unspent Transaction Output — Bitcoin\'s model for tracking ownership' },
      { term: 'Peeling Chain', definition: 'Pattern where small amounts are split off at each transaction hop' },
      { term: 'CoinJoin', definition: 'Privacy technique combining multiple users\' transactions into one' },
      { term: 'Mixer/Tumbler', definition: 'Service that pools and redistributes crypto to break traceability' },
      { term: 'Chainalysis', definition: 'Leading blockchain analytics platform used by law enforcement' }
    ],
    labs: [
      lab('lab-tx-tracing', 'Blockchain Transaction Tracing', 'Trace a simulated theft through multiple hops, mixer interactions, and cross-chain bridges.', 'advanced', '70 min',
        ['Map initial theft transaction', 'Trace through intermediate addresses', 'Detect mixer interaction', 'Identify exchange deposit and report'],
        [
          labStep('s1', 'Initial Theft Analysis', 'Map the exploit transaction and identify first-hop address', 'Analyze the exploit tx, identify funds flowing to attacker', 'Attacker\'s first-hop address identified with stolen amount'),
          labStep('s2', 'Multi-Hop Tracing', 'Follow funds through 5 intermediate addresses', 'Track the transaction graph, identify peeling chain patterns', 'Complete hop-by-hop trace with amounts and timestamps'),
          labStep('s3', 'Mixer Detection', 'Identify mixer deposit and document the trace break', 'Detect deposit to mixer contract, document amount and timing', 'Mixer interaction documented with correlation opportunities'),
          labStep('s4', 'Exchange & Report', 'Identify exchange deposit and produce forensic report', 'Detect funds at known exchange address, create formal report', 'Forensic report with transaction hashes, timeline, and evidence chain')
        ],
        ['How does transaction graph analysis overcome pseudonymity?', 'What statistical techniques can partially de-anonymize mixer usage?', 'How do exchange KYC requirements create attribution opportunities?'],
        'Chainalysis helped recover $30M of the $625M stolen in the Ronin bridge hack by tracing to exchange deposits.',
        'Blockchain forensics maps to digital evidence handling standards — chain of custody and evidence preservation.'
      )
    ],
    assessmentQuestions: [
      { question: 'An attacker steals $5M in ETH. They send it through Tornado Cash in 10 equal deposits of $500K. A SOC analyst notices a pattern of withdrawals matching the deposit amounts within 2-hour windows. What forensic technique is this?', options: ['Transaction graph analysis', 'Address clustering by common input', 'Timing correlation analysis for mixer de-anonymization', 'Behavioral analysis of on-chain spending patterns'], correctIndex: 2, explanation: 'Timing correlation exploits the temporal relationship between mixer deposits and withdrawals. If deposits and withdrawals consistently occur within similar time windows, the linkage probability increases — even through a privacy protocol.' }
    ]
  },
  {
    id: 'vpn-tor-blockchain',
    number: 8,
    title: 'Privacy Networks, VPNs & Blockchain Anonymity',
    subtitle: 'Network Privacy vs Blockchain Transparency',
    description: 'Understand how VPNs, Tor, and I2P intersect with blockchain privacy. Analyze privacy-focused blockchains and their implications for SOC monitoring.',
    duration: '3-4 hours',
    concepts: [
      { title: 'Tor & Blockchain: Network-Level Anonymity', explanation: 'Running a blockchain node over Tor hides the node\'s IP but introduces latency and Sybil risks. Bitcoin supports Tor natively. Attackers broadcast through Tor to avoid IP tracing.', whyMatters: 'SOC teams must understand Tor\'s role. Tor-originating transactions may indicate privacy-conscious users or threat actors. Tor adds privacy but increases eclipse attack vulnerability.', commonMistakes: ['Assuming Tor makes blockchain untraceable', 'Not understanding Tor exit node risks', 'Blocking all Tor without considering legitimate use', 'Confusing network anonymity with transaction privacy'] },
      { title: 'Privacy Coins: Monero, Zcash, and Detection', explanation: 'Monero uses ring signatures, stealth addresses, and RingCT to hide sender, receiver, and amount. Zcash uses zk-SNARKs for optional privacy.', whyMatters: 'Privacy coins are used in ransomware and darknet markets. Research shows partial Monero traceability through timing analysis and output poisoning.', commonMistakes: ['Assuming privacy coins are completely untraceable', 'Not understanding default vs optional privacy', 'Ignoring exchange on/off ramp de-anonymization', 'Not monitoring for cryptojacking'] }
    ],
    keyTerms: [
      { term: 'Ring Signature', definition: 'Cryptographic signature that obscures the true signer among a group of decoys' },
      { term: 'Stealth Address', definition: 'One-time address generated for each transaction to prevent linking' },
      { term: 'zk-SNARK', definition: 'Zero-Knowledge Succinct Non-Interactive Argument of Knowledge — privacy proof' },
      { term: 'Cryptojacking', definition: 'Unauthorized use of computing resources to mine cryptocurrency' }
    ],
    labs: [
      lab('lab-privacy-analysis', 'Blockchain Privacy Network Analysis', 'Analyze privacy tools and blockchain transactions. Detect Tor usage, assess privacy coin tracing, create monitoring playbooks.', 'advanced', '50 min',
        ['Identify Tor-originating connections', 'Compare traceability across chains', 'Analyze cryptojacking detection', 'Create privacy transaction monitoring playbook'],
        [
          labStep('s1', 'Tor Detection', 'Identify Tor-originating blockchain connections', 'Analyze node connection logs for Tor exit node IPs', 'Tor connections identified and patterns assessed'),
          labStep('s2', 'Traceability Comparison', 'Compare tracing across Bitcoin, Monero, Zcash', 'Attempt to trace test transactions on each chain', 'Visibility comparison documented per chain'),
          labStep('s3', 'Cryptojacking Detection', 'Analyze detection strategies for privacy coin mining', 'Review CPU patterns, network signatures, mining pool comms', 'Cryptojacking detection rules created and tested'),
          labStep('s4', 'Monitoring Playbook', 'Create SOC playbook for privacy-enhanced transactions', 'Define detection rules, escalation, and compliance reporting', 'Complete playbook covering Tor, privacy coins, and cryptojacking')
        ],
        ['How does Tor increase eclipse attack vulnerability for blockchain nodes?', 'What heuristics can partially trace Monero transactions?', 'How should SOC teams balance privacy rights with monitoring obligations?'],
        'In 2020, the IRS offered a $625K bounty for anyone who could reliably trace Monero transactions.',
        'Privacy monitoring maps to the tension between security monitoring and data protection regulations (GDPR Article 6).'
      )
    ],
    assessmentQuestions: [
      { question: 'Your SOC detects a blockchain node broadcasting transactions exclusively through Tor, with all transactions going to addresses associated with a known ransomware group. Which response is most appropriate?', options: ['Block all Tor traffic to your blockchain nodes immediately', 'Continue monitoring and correlate with other threat intelligence before taking action', 'Report the Tor exit node IP to law enforcement as the attacker', 'Ignore it — Tor usage is not inherently suspicious'], correctIndex: 1, explanation: 'Correlation is key. Tor usage alone isn\'t actionable, but combined with ransomware address association, it\'s a strong signal. Blocking Tor may tip off the attacker. The Tor exit node IP is NOT the attacker\'s IP. Continue monitoring to build a complete intelligence picture.' }
    ]
  },
  // ── SECTION 3: BLOCKCHAIN SOC OPERATIONS (Modules 9-13) ──
  {
    id: 'blockchain-soc-monitoring',
    number: 9,
    title: 'Blockchain SOC Monitoring & Alert Engineering',
    subtitle: 'Building Detection Rules for On-Chain Threats',
    description: 'Design blockchain-specific SIEM rules, on-chain monitoring alerts, and DeFi risk dashboards.',
    duration: '5-6 hours',
    concepts: [
      { title: 'On-Chain Monitoring Architecture', explanation: 'Blockchain SOC monitoring requires: node infrastructure for real-time data, event indexers for contract events, mempool monitors for pre-confirmation threats, cross-chain aggregators for bridge monitoring.', whyMatters: 'Traditional SIEM doesn\'t cover on-chain threats. Detection latency matters — exploits complete in seconds.', commonMistakes: ['Using only traditional SIEM for blockchain', 'Not monitoring mempool', 'Relying on third-party explorers instead of own nodes', 'No cross-chain monitoring'] },
      { title: 'Detection Rules for Common Exploits', explanation: 'Key patterns: flash loan (single-tx borrow→manipulate→repay), rug pull (liquidity removal + ownership renounce), bridge exploit (minting without lock), wallet drainer (approve() to malicious contracts).', whyMatters: 'Each exploit type has detectable on-chain signatures. Proactive alerting can save funds. Speed of detection = funds saved.', commonMistakes: ['Too many false positives', 'Not correlating on-chain with off-chain signals', 'Ignoring time-based patterns', 'Not updating rule libraries'] },
      { title: 'Incident Classification for Blockchain Events', explanation: 'Proposed taxonomy: P1 (active exploit, funds draining), P2 (suspicious contract deployment), P3 (governance anomaly, oracle deviation), P4 (new contract interaction).', whyMatters: 'Without proper classification, teams either alert-fatigue or miss critical exploits. P1 response window may be seconds.', commonMistakes: ['Using traditional ITSM severity without blockchain context', 'Not factoring TVL into severity', 'Treating all large transfers as suspicious', 'No automated response playbooks for P1'] }
    ],
    keyTerms: [
      { term: 'Forta Network', definition: 'Decentralized network of bots that monitor blockchain transactions for threats' },
      { term: 'Event Indexer', definition: 'Service that indexes and queries smart contract events for monitoring' },
      { term: 'Wallet Drainer', definition: 'Malicious smart contract designed to steal tokens via approval mechanisms' },
      { term: 'Rug Pull', definition: 'Scam where developers remove liquidity and abandon a project with investors\' funds' }
    ],
    labs: [
      lab('lab-blockchain-siem', 'Blockchain SIEM Rule Engineering', 'Create detection rules for blockchain exploit patterns.', 'advanced', '75 min',
        ['Ingest blockchain event logs', 'Create flash loan detection rules', 'Create rug pull detection rules', 'Test and tune against attack data'],
        [
          labStep('s1', 'Log Ingestion', 'Ingest simulated blockchain events into SIEM', 'Parse transactions, contract events, mempool entries', 'Blockchain data structured in SIEM-compatible format'),
          labStep('s2', 'Flash Loan Rules', 'Create detection for flash loan attack patterns', 'Build rules for single-tx borrow-manipulate-repay with value thresholds', 'Flash loan detection rules active and tested'),
          labStep('s3', 'Rug Pull Rules', 'Create rug pull indicator detection', 'Monitor liquidity removal events, ownership changes, approval revocations', 'Rug pull detection rules catching simulated events'),
          labStep('s4', 'Tune & Test', 'Test against simulated data and tune false positives', 'Run historical exploit data, adjust thresholds', 'Rules tuned with documented false positive rates')
        ],
        ['What on-chain signals distinguish a legitimate large trade from an exploit?', 'How do you set detection thresholds that balance sensitivity and false positives?', 'Why is mempool monitoring important for pre-confirmation detection?'],
        'Forta Network bots detected the Euler Finance exploit 30 seconds after the first malicious transaction.',
        'Blockchain detection engineering maps to NIST CSF Detect function — continuous security monitoring.'
      )
    ],
    assessmentQuestions: [
      { question: 'Your blockchain monitoring detects: (1) A new contract deployed 2 minutes ago, (2) $10M liquidity added, (3) Ownership renounced, (4) Contract has a hidden function callable by the deployer. What is the most likely threat?', options: ['Normal DeFi protocol launch with renounced ownership', 'Sophisticated rug pull — hidden function will drain liquidity despite renounced ownership', 'Flash loan attack preparation', 'Governance token distribution event'], correctIndex: 1, explanation: 'Ownership renouncement paired with hidden callable functions is a rug pull red flag. The deployer appears to have given up control, but the hidden function bypasses the renounced owner check. This pattern has been used in hundreds of rug pulls.' }
    ]
  },
  {
    id: 'crypto-incident-response',
    number: 10,
    title: 'Cryptocurrency Incident Response',
    subtitle: 'When Millions Vanish in Seconds',
    description: 'Execute blockchain-specific incident response — from detection through containment, fund tracing, law enforcement coordination, and recovery.',
    duration: '4-5 hours',
    concepts: [
      { title: 'Blockchain IR vs Traditional IR', explanation: 'Key differences: no rollback, speed matters more, global jurisdiction, public ledger with pseudonymous attacker, limited containment options.', whyMatters: 'Traditional IR playbooks assume containment and recovery. In blockchain, once funds transfer, containment requires exchange cooperation or contract pauses.', commonMistakes: ['Following traditional IR timelines', 'No pre-established exchange relationships', 'Contacting law enforcement before on-chain containment', 'No contract pause mechanism'] },
      { title: 'Fund Recovery & Exchange Cooperation', explanation: 'Post-exploit: trace to exchange deposits, contact compliance teams with evidence, file law enforcement reports, engage analytics firms, consider on-chain messaging.', whyMatters: 'Fund recovery depends on speed and evidence quality. Exchange freezes within hours have meaningful recovery probability. Days of delay = near-zero recovery.', commonMistakes: ['No prepared exchange contact lists', 'Incomplete evidence in freeze requests', 'Not preserving chain of custody', 'Public disclosure before private recovery'] }
    ],
    keyTerms: [
      { term: 'Kill Switch', definition: 'Smart contract pause mechanism to halt operations during incidents' },
      { term: 'War Room', definition: 'Dedicated incident response coordination space for active exploits' },
      { term: 'On-Chain Message', definition: 'Transaction with embedded text data sent to an attacker\'s address' },
      { term: 'IC3', definition: 'FBI\'s Internet Crime Complaint Center — for reporting crypto crimes' }
    ],
    labs: [
      lab('lab-crypto-ir', 'Cryptocurrency IR Tabletop Exercise', 'Simulated DeFi exploit response — from alert through fund tracing, exchange coordination, and disclosure.', 'advanced', '65 min',
        ['Triage blockchain SOC alert', 'Trace funds through hops and bridges', 'Draft exchange freeze requests', 'Create post-incident report'],
        [
          labStep('s1', 'Alert Triage', 'Receive and classify: "Unusual contract interaction — $2M TVL at risk"', 'Classify severity, activate IR team, begin initial analysis', 'P1 classification confirmed, IR team activated'),
          labStep('s2', 'Fund Tracing', 'Trace exploited funds through 3 hops and a bridge', 'Follow the money with transaction hashes, timestamps, amounts', 'Complete trace documented through bridge transfer'),
          labStep('s3', 'Exchange Requests', 'Draft freeze requests with supporting evidence', 'Prepare formal requests to 2 exchanges with all evidence', 'Freeze requests ready with transaction hashes and amounts'),
          labStep('s4', 'Post-Incident Report', 'Create comprehensive post-incident report', 'Document timeline, root cause, funds recovered, recommendations', 'Professional incident report with lessons learned')
        ],
        ['Why is speed critical in blockchain incident response?', 'What evidence do exchanges require for freeze requests?', 'How should post-incident disclosure balance transparency with ongoing investigation?'],
        'The Wormhole team recovered $325M by negotiating with the attacker via on-chain messages and a $10M bug bounty offer.',
        'Blockchain IR extends traditional incident response frameworks (NIST 800-61) with crypto-specific containment and recovery procedures.'
      )
    ],
    assessmentQuestions: [
      { question: 'A DeFi protocol detects an active exploit — $5M drained in the last 3 minutes and continuing. The team can pause the contract, which will also halt legitimate user withdrawals affecting 10,000 users. What is the correct first action?', options: ['Pause the contract immediately — stopping the drain takes priority over user inconvenience', 'Wait 15 minutes to assess the full scope before making containment decisions', 'Contact law enforcement first to establish legal authority for the pause', 'Post on social media to warn users before taking technical action'], correctIndex: 0, explanation: 'With an active drain, every second lost is funds lost. Pausing the contract is the equivalent of isolating a compromised system. Temporary user inconvenience is vastly preferable to continued fund loss. Assessment, communication, and law enforcement come after containment.' }
    ]
  },
  {
    id: 'blockchain-threat-intel',
    number: 11,
    title: 'Blockchain Threat Intelligence & Attribution',
    subtitle: 'Tracking Threat Actors Across Chains',
    description: 'Build blockchain threat intelligence capabilities — address clustering, entity attribution, dark web monitoring, and integrating blockchain IOCs.',
    duration: '4-5 hours',
    concepts: [
      { title: 'Address Clustering & Entity Attribution', explanation: 'Clustering groups addresses belonging to the same entity using heuristics: common input ownership, contract creation patterns, exchange deposit analysis, and cross-chain correlations.', whyMatters: 'Attribution transforms pseudonymous addresses into identified entities, enabling tracking across campaigns and linking to known groups like Lazarus.', commonMistakes: ['Over-relying on automated clustering', 'Assuming one address = one entity', 'Not considering fresh-address sophistication', 'Ignoring cross-chain activity'] },
      { title: 'Nation-State Blockchain Threats', explanation: 'North Korea\'s Lazarus Group has stolen $3B+ in crypto. TTPs: social engineering targeting DeFi devs, supply chain attacks on crypto tools, sophisticated multi-chain laundering.', whyMatters: 'Nation-state actors represent the most sophisticated blockchain threat with months-long operations and advanced laundering.', commonMistakes: ['Underestimating nation-state sophistication', 'Not monitoring social engineering on dev teams', 'Assuming sanctioned addresses are only IOCs', 'Not participating in industry ISACs'] }
    ],
    keyTerms: [
      { term: 'Address Clustering', definition: 'Grouping blockchain addresses belonging to the same entity using heuristic analysis' },
      { term: 'Lazarus Group', definition: 'North Korean state-sponsored hacking group responsible for $3B+ in crypto theft' },
      { term: 'IOC', definition: 'Indicator of Compromise — observable data indicating potential malicious activity' },
      { term: 'ISAC', definition: 'Information Sharing and Analysis Center — industry threat intelligence sharing' }
    ],
    labs: [
      lab('lab-threat-intel', 'Blockchain Threat Intelligence', 'Build threat intel profile — cluster addresses, attribute activity, integrate into TIP.', 'advanced', '60 min',
        ['Cluster related exploit addresses', 'Cross-reference with known TTPs', 'Create blockchain IOCs for SIEM', 'Produce threat intelligence report'],
        [
          labStep('s1', 'Address Clustering', 'Analyze related exploit transactions and cluster addresses', 'Use common input heuristics and timing analysis', 'Address cluster identified belonging to single entity'),
          labStep('s2', 'TTP Matching', 'Cross-reference with known threat actor behaviors', 'Compare patterns with Lazarus, FIN12 documented TTPs', 'TTP alignment assessment with confidence scoring'),
          labStep('s3', 'IOC Generation', 'Create blockchain IOCs for SIEM ingestion', 'Generate address lists, contract signatures, behavioral patterns', 'IOC feed ready for automated detection'),
          labStep('s4', 'Intel Report', 'Produce structured threat intelligence report', 'Write report with MITRE ATT&CK mapping and recommended defenses', 'Professional threat intel report with actionable recommendations')
        ],
        ['How reliable is address clustering for attribution?', 'What distinguishes nation-state crypto operations from criminal groups?', 'How should blockchain IOCs be integrated with traditional threat intelligence?'],
        'Chainalysis attributed 60% of all crypto hacks in 2022 to North Korea-linked groups through address clustering.',
        'Blockchain threat intelligence extends MITRE ATT&CK with crypto-specific TTPs and IOC types.'
      )
    ],
    assessmentQuestions: [
      { question: 'Your blockchain analytics shows 5 different DeFi exploits over 6 months. Address clustering links all attacker wallets to the same entity. All stolen funds pass through the same mixer contract within 24 hours. What is the most likely attribution?', options: ['Opportunistic individual hacker exploiting known vulnerabilities', 'Organized crime group with dedicated DeFi exploitation capabilities', 'Bug bounty researcher testing in production without authorization', 'Automated exploit bot operated by multiple unrelated actors'], correctIndex: 1, explanation: 'Multiple exploits over 6 months with consistent operational patterns (same mixer, same timing, clustered wallets) indicate an organized group with dedicated capabilities and established laundering infrastructure — not opportunistic or automated.' }
    ]
  },
  {
    id: 'crypto-compliance-aml',
    number: 12,
    title: 'Crypto Compliance, AML & Regulatory Framework',
    subtitle: 'Travel Rule, FATF, and Sanctions Compliance',
    description: 'Navigate the regulatory landscape — KYC/AML, FATF Travel Rule, OFAC sanctions screening, and compliance-SOC integration.',
    duration: '3-4 hours',
    concepts: [
      { title: 'FATF Travel Rule & Crypto Compliance', explanation: 'VASPs must share sender/receiver info for transactions above $1,000. Challenges: no standard protocol, privacy conflicts, identifying counterparty for unhosted wallets.', whyMatters: 'Compliance failures = massive fines. SOC teams at crypto businesses implement monitoring satisfying both security and compliance requirements.', commonMistakes: ['Treating compliance as only legal team\'s problem', 'No automated sanctions screening', 'Ignoring jurisdictional differences', 'Not maintaining updated sanctions lists'] },
      { title: 'Sanctions Screening & OFAC Compliance', explanation: 'OFAC maintains a sanctions list including blockchain addresses. Tornado Cash was sanctioned in 2022. Compliance requires screening every counterparty address.', whyMatters: 'Interacting with sanctioned addresses, even unknowingly, can result in severe penalties. Sanctioned entities constantly create new addresses.', commonMistakes: ['Only screening direct counterparties', 'Not considering contamination risk', 'Using outdated sanctions lists', 'No sanctions hit handling process'] }
    ],
    keyTerms: [
      { term: 'VASP', definition: 'Virtual Asset Service Provider — regulated entity handling crypto assets' },
      { term: 'Travel Rule', definition: 'FATF requirement to share sender/receiver information for transactions above threshold' },
      { term: 'SAR', definition: 'Suspicious Activity Report — regulatory filing for suspicious transactions' },
      { term: 'KYC', definition: 'Know Your Customer — identity verification required by financial regulations' },
      { term: 'OFAC', definition: 'Office of Foreign Assets Control — US sanctions enforcement body' }
    ],
    labs: [
      lab('lab-compliance', 'Crypto Compliance & Sanctions Screening', 'Implement transaction monitoring and sanctions screening workflow.', 'intermediate', '50 min',
        ['Set up address screening', 'Process compliance alerts', 'Generate Suspicious Activity Report', 'Create compliance dashboard'],
        [
          labStep('s1', 'Sanctions Screening', 'Set up address screening against simulated sanctions list', 'Implement function checking counterparties against sanctioned addresses', 'Screening function operational with test addresses'),
          labStep('s2', 'Compliance Alert', 'Process alert for 2-hop sanctioned address interaction', 'Determine if transaction violates policy, document rationale', 'Decision documented with supporting analysis'),
          labStep('s3', 'SAR Filing', 'Generate Suspicious Activity Report', 'Fill simulated SAR with transaction details and indicators', 'Complete SAR ready for regulatory submission'),
          labStep('s4', 'Dashboard', 'Create compliance monitoring dashboard', 'Design metrics: screened transactions, hits, SARs, latency', 'Dashboard showing all compliance KPIs')
        ],
        ['What is the difference between direct and indirect sanctions exposure?', 'How frequently should sanctions lists be updated?', 'What is the SOC team\'s role in compliance monitoring?'],
        'Bittrex was fined $53M by OFAC for processing transactions with sanctioned jurisdictions without proper screening.',
        'Crypto compliance maps to GRC frameworks — regulatory compliance monitoring and reporting.'
      )
    ],
    assessmentQuestions: [
      { question: 'Your exchange receives a $50K deposit. The source address interacted with Tornado Cash 3 hops back but is not itself sanctioned. How should you handle this?', options: ['Reject the deposit — any Tornado Cash association is grounds for refusal', 'Accept the deposit — the source address itself is not on the sanctions list', 'Flag for enhanced due diligence — assess the nature and context of the Tornado Cash interaction before making a decision', 'Freeze the account and report to OFAC immediately'], correctIndex: 2, explanation: 'Multi-hop sanctions exposure requires risk-based assessment, not blanket rejection or acceptance. Enhanced due diligence examines: was the user the mixer user or a downstream recipient? Is the amount consistent with laundering? This balanced approach satisfies compliance without over-blocking.' }
    ]
  },
  {
    id: 'nft-security',
    number: 13,
    title: 'NFT Security & Digital Asset Protection',
    subtitle: 'Beyond JPEG — Real Security Risks in NFTs',
    description: 'Analyze NFT-specific security risks — marketplace exploits, metadata manipulation, wash trading detection, and metadata storage implications.',
    duration: '3-4 hours',
    concepts: [
      { title: 'NFT Attack Vectors & Marketplace Exploits', explanation: 'Attacks: signature replay (reusing approvals), metadata manipulation (changing image after sale), wash trading (self-trading price inflation), setApprovalForAll phishing (draining all NFTs).', whyMatters: 'NFT marketplace exploits have caused hundreds of millions in losses. SOC teams must understand NFT threats to protect platform users.', commonMistakes: ['Assuming NFT theft is just phishing', 'Not understanding setApprovalForAll danger', 'Ignoring off-chain metadata mutability', 'Not monitoring wash trading'] },
      { title: 'On-Chain vs Off-Chain Metadata Security', explanation: 'Most NFT metadata is stored off-chain (IPFS, Arweave, centralized servers). On-chain is immutable but expensive. Off-chain has availability, centralization, and integrity risks.', whyMatters: 'A collection on a centralized server can have art replaced. IPFS without pinning can become inaccessible. Critical for NFT security assessments.', commonMistakes: ['Assuming all NFTs are on-chain', 'Not verifying IPFS pinning', 'Trusting metadata URLs won\'t change', 'Not checking token URI update permissions'] }
    ],
    keyTerms: [
      { term: 'setApprovalForAll', definition: 'ERC-721 function granting unlimited access to all tokens — prime phishing target' },
      { term: 'Wash Trading', definition: 'Self-trading to artificially inflate transaction volume and price' },
      { term: 'IPFS', definition: 'InterPlanetary File System — decentralized content-addressed storage' },
      { term: 'Arweave', definition: 'Permanent decentralized storage using proof-of-access consensus' },
      { term: 'Token URI', definition: 'Function returning the metadata URL for an NFT — determines what the NFT "is"' }
    ],
    labs: [
      lab('lab-nft-security', 'NFT Security Assessment', 'Assess NFT collection security — contract permissions, metadata storage, marketplace patterns.', 'intermediate', '45 min',
        ['Audit NFT contract permissions', 'Verify metadata storage integrity', 'Detect wash trading patterns', 'Create collection security scorecard'],
        [
          labStep('s1', 'Contract Audit', 'Check for dangerous permissions in the NFT contract', 'Analyze mint functions, approval exposure, admin controls', 'Permission map with risk ratings for each function'),
          labStep('s2', 'Metadata Verification', 'Verify metadata storage integrity', 'Check IPFS/Arweave/centralized hosting, test accessibility', 'Metadata storage assessment with durability rating'),
          labStep('s3', 'Wash Trading Detection', 'Detect wash trading in simulated marketplace data', 'Analyze for self-trading patterns, circular fund flows', 'Wash trading instances identified with evidence'),
          labStep('s4', 'Security Scorecard', 'Create comprehensive NFT collection security score', 'Rate across contract, metadata, ownership, marketplace safety', 'Complete scorecard with recommendations')
        ],
        ['Why is setApprovalForAll the most dangerous function in ERC-721?', 'How does metadata storage affect long-term NFT value?', 'What on-chain patterns indicate wash trading?'],
        'The OpenSea Wyvern exploit used signature replay to steal NFTs worth $1.7M from users who had signed old approvals.',
        'NFT security maps to digital asset protection and intellectual property risk management.'
      )
    ],
    assessmentQuestions: [
      { question: 'An NFT collection uses a centralized server for metadata. The project team has not renounced the token URI update function. What is the risk?', options: ['No risk — centralized hosting is standard practice', 'The team can change what the NFTs look like or point to after purchase', 'Users cannot transfer their NFTs to other wallets', 'The smart contract can be upgraded to steal tokens'], correctIndex: 1, explanation: 'If the team can update the token URI and metadata is centralized, they can change the image, attributes, or entire content of every NFT after sale — a form of rug pull where the art becomes worthless or changes to something else entirely.' }
    ]
  },
  // ── SECTION 4: ADVANCED BLOCKCHAIN SECURITY (Modules 14-18) ──
  {
    id: 'web3-security-audit',
    number: 14,
    title: 'Web3 Security Auditing Methodology',
    subtitle: 'Professional Smart Contract Security Audits',
    description: 'Professional auditing methodology — scope definition, vulnerability identification, severity classification, and report writing with Slither, Mythril, Echidna.',
    duration: '5-6 hours',
    concepts: [
      { title: 'Audit Methodology: Automated + Manual', explanation: 'Professional audits combine automated analysis (Slither, Mythril, Echidna) with manual review. Neither alone is sufficient — tools miss logic bugs, manual review misses edge cases.', whyMatters: 'Audited protocols still get exploited, but probability drops dramatically. Understanding audit methodology helps assess whether audits are thorough or superficial.', commonMistakes: ['Relying solely on automated tools', 'Treating audit as one-time event', 'Not auditing deployment scripts', 'Ignoring economic attack vectors'] },
      { title: 'Vulnerability Classification & Severity', explanation: 'Critical: direct fund loss >$1M. High: fund loss under specific conditions. Medium: griefing, DoS. Low: best practices. Each needs proof-of-concept and remediation.', whyMatters: 'Proper severity determines fix urgency. SOC teams use audit severity to prioritize monitoring resources.', commonMistakes: ['Over-classifying all as Critical', 'No proof-of-concept exploits', 'Ignoring informational findings', 'Not tracking remediation status'] }
    ],
    keyTerms: [
      { term: 'Slither', definition: 'Static analysis framework for Solidity smart contracts' },
      { term: 'Mythril', definition: 'Symbolic execution tool for finding smart contract vulnerabilities' },
      { term: 'Echidna', definition: 'Fuzzing tool that generates random inputs to find contract bugs' },
      { term: 'Formal Verification', definition: 'Mathematical proof that a contract behaves according to its specification' }
    ],
    labs: [
      lab('lab-audit', 'Smart Contract Security Audit', 'Complete audit of a deliberately vulnerable DeFi protocol.', 'advanced', '90 min',
        ['Run automated analysis', 'Manual business logic review', 'Write proof-of-concept exploits', 'Produce professional audit report'],
        [
          labStep('s1', 'Automated Analysis', 'Run Slither and Mythril on target contract', 'Execute both tools, collect and deduplicate findings', 'Automated findings catalogued with severity'),
          labStep('s2', 'Manual Review', 'Review business logic and access control', 'Read every function, map access control matrix', 'Logic flaws identified that automated tools missed'),
          labStep('s3', 'PoC Exploits', 'Write proof-of-concept for high-severity findings', 'Create test scripts demonstrating exploitability', 'Working exploits proving each critical/high vulnerability'),
          labStep('s4', 'Audit Report', 'Produce professional audit report', 'Executive summary, methodology, findings, PoCs, recommendations', 'Complete audit report meeting industry standards')
        ],
        ['Why do automated tools miss business logic vulnerabilities?', 'How should audit scope be defined for maximum coverage?', 'What makes an audit report actionable vs just informational?'],
        'Trail of Bits, OpenZeppelin, and Consensys Diligence charge $30K-$500K+ per audit depending on code complexity.',
        'Smart contract auditing maps to secure development lifecycle — code review and penetration testing phases.'
      )
    ],
    assessmentQuestions: [
      { question: 'A DeFi protocol claims "fully audited by 3 firms." You review the audits and find they only cover the core lending contract. The protocol also uses a custom oracle, a bridge adapter, and a governance module — none audited. What is your risk assessment?', options: ['Low risk — the core lending contract is the most important part', 'Medium risk — the audits provide substantial coverage', 'High risk — unaudited components create significant blind spots that could compromise the entire protocol', 'Cannot assess without knowing which audit firms performed the review'], correctIndex: 2, explanation: 'Partial audit coverage creates a false sense of security. Attackers target the weakest link — the unaudited oracle, bridge, or governance module. Composability means a vulnerability in any component can compromise the entire protocol.' }
    ]
  },
  {
    id: 'dao-governance-security',
    number: 15,
    title: 'DAO Governance & Voting Security',
    subtitle: 'When Democracy Gets Exploited',
    description: 'Analyze DAO security — governance token attacks, flash loan voting, proposal manipulation, and timelock bypass.',
    duration: '3-4 hours',
    concepts: [
      { title: 'Governance Attack Vectors', explanation: 'Flash loan voting (borrow, vote, return in one tx), proposal front-running, governance takeover through token accumulation, timelock exploitation.', whyMatters: 'Governance controls protocol parameters. A governance attack through "legitimate" channels may not trigger security alerts.', commonMistakes: ['Not monitoring governance forums', 'Assuming token-weighted voting is fair', 'No vote-escrow against flash loans', 'Ignoring whale address concentration'] },
      { title: 'Timelock & Multi-sig Governance Security', explanation: 'Timelocks delay governance execution (24-48 hours). Multi-sig requires M-of-N signers. Combined: defense-in-depth for governance.', whyMatters: 'Timelock monitoring is a key SOC function. Detecting suspicious proposals during timelock enables intervention.', commonMistakes: ['Timelocks too short', 'Not monitoring timelock queued transactions', 'All multisig keys held by same team', 'No emergency bypass for security patches'] }
    ],
    keyTerms: [
      { term: 'DAO', definition: 'Decentralized Autonomous Organization — blockchain-based governance entity' },
      { term: 'Governance Token', definition: 'Token granting voting rights in protocol decisions' },
      { term: 'Timelock', definition: 'Smart contract delay between proposal approval and execution' },
      { term: 'Vote Escrow', definition: 'Mechanism requiring token lock-up period before voting rights activate' }
    ],
    labs: [
      lab('lab-governance', 'DAO Governance Attack Simulation', 'Execute and defend against governance attacks on a test DAO.', 'advanced', '55 min',
        ['Execute flash loan governance attack', 'Implement prevention mechanisms', 'Monitor timelock for suspicious proposals', 'Design governance security framework'],
        [
          labStep('s1', 'Flash Loan Vote', 'Execute flash loan governance attack on test DAO', 'Borrow governance tokens, create and vote on malicious proposal, return', 'Flash loan voting attack successfully demonstrated'),
          labStep('s2', 'Prevention', 'Implement vote checkpointing', 'Require token holding before proposal snapshot for voting eligibility', 'Flash loan voting prevented by checkpoint mechanism'),
          labStep('s3', 'Timelock Monitoring', 'Monitor for suspicious queued transactions', 'Set up alerts for timelock-queued transactions matching suspicious patterns', 'Monitoring rules active and tested'),
          labStep('s4', 'Security Framework', 'Design comprehensive governance security framework', 'Define monitoring events, thresholds, response procedures', 'Complete governance security framework documented')
        ],
        ['How does vote-escrow prevent flash loan voting?', 'What governance events should SOC teams monitor?', 'How do you balance governance speed with security?'],
        'Beanstalk lost $182M to a flash loan governance attack in April 2022.',
        'DAO governance security maps to corporate governance risk management and board-level decision controls.'
      )
    ],
    assessmentQuestions: [
      { question: 'A DAO uses token-weighted voting with no vote escrow. An attacker takes a $100M flash loan of governance tokens. They create a proposal to transfer the $50M treasury to their address and vote to approve it. The proposal passes. What prevented this from executing immediately?', options: ['Nothing — the funds are transferred instantly upon vote passage', 'The timelock delay gives the community time to detect and respond before execution', 'Other token holders automatically get a veto window', 'The smart contract requires multisig approval regardless of vote outcome'], correctIndex: 1, explanation: 'The timelock is the last line of defense. Even though the vote passes, execution is delayed (typically 24-48 hours). This window allows the community to detect the malicious proposal and take countermeasures. Without a timelock, the treasury would be drained in the same block.' }
    ]
  },
  {
    id: 'zero-knowledge-proofs',
    number: 16,
    title: 'Zero-Knowledge Proofs & Privacy Technologies',
    subtitle: 'Proving Without Revealing',
    description: 'Understand ZK proofs (zk-SNARKs, zk-STARKs) — the foundation for blockchain privacy and scalability. ZK rollups, privacy protocols, and ZK circuit security.',
    duration: '4-5 hours',
    concepts: [
      { title: 'What are Zero-Knowledge Proofs?', explanation: 'A ZK proof lets a prover demonstrate a statement is true without revealing information beyond the statement\'s validity. Foundation for blockchain privacy and scalability.', whyMatters: 'ZK is transforming blockchain: rollups for scalability, privacy (Zcash, Tornado Cash), identity verification. Essential for next-gen blockchain security.', commonMistakes: ['Thinking ZK is only for privacy', 'Not understanding zk-SNARK trusted setup', 'Ignoring ZK circuit bug difficulty', 'Assuming ZK makes everything private'] },
      { title: 'ZK Rollups & Layer 2 Security', explanation: 'ZK rollups batch transactions off-chain, generate validity proofs, post to L1. Provides L1 security with L2 throughput via cryptographic proofs.', whyMatters: 'ZK rollups are becoming the dominant scaling solution. SOC teams must understand L2 security: sequencer compromise, forced exits, bridge contract monitoring.', commonMistakes: ['Assuming L2 = L1 security', 'Not monitoring sequencer health', 'Ignoring data availability requirements', 'Not understanding forced exit mechanisms'] }
    ],
    keyTerms: [
      { term: 'zk-SNARK', definition: 'Zero-Knowledge Succinct Non-Interactive Argument of Knowledge — compact cryptographic proof' },
      { term: 'zk-STARK', definition: 'Zero-Knowledge Scalable Transparent Argument of Knowledge — no trusted setup required' },
      { term: 'ZK Rollup', definition: 'Layer 2 scaling using zero-knowledge proofs for transaction validity' },
      { term: 'Trusted Setup', definition: 'Ceremony generating parameters for zk-SNARKs — compromise invalidates all proofs' },
      { term: 'Sequencer', definition: 'Entity ordering and executing transactions on a Layer 2 rollup' }
    ],
    labs: [
      lab('lab-zk-proof', 'Zero-Knowledge Proof Demonstration', 'Implement a simple ZK circuit, generate/verify proofs, analyze ZK security properties.', 'advanced', '60 min',
        ['Implement a simple ZK circuit', 'Generate and verify proofs', 'Test false proof rejection', 'Analyze ZK rollup security'],
        [
          labStep('s1', 'ZK Circuit', 'Implement ZK proof: prove hash preimage knowledge', 'Write circuit that proves hash knowledge without revealing the preimage', 'ZK circuit compiles and generates proving/verification keys'),
          labStep('s2', 'Proof Generation', 'Generate and verify a ZK proof', 'Run proof generation with secret input, verify with public output', 'Proof generated and verified successfully'),
          labStep('s3', 'False Proof Test', 'Attempt to generate a proof with wrong input', 'Try proving knowledge of incorrect preimage', 'Verifier correctly rejects the false proof'),
          labStep('s4', 'Rollup Architecture', 'Analyze ZK rollup security architecture', 'Map trust assumptions, DA requirements, failure modes', 'ZK rollup security assessment with risk analysis')
        ],
        ['Why do zk-SNARKs require a trusted setup and what happens if it\'s compromised?', 'How do ZK rollups achieve L1 security guarantees on L2?', 'What are the security implications of ZK circuit bugs?'],
        'zkSync Era and StarkNet process millions of transactions per day using ZK proofs for L1-grade security at L2 speed.',
        'Zero-knowledge proofs map to privacy-preserving audit and compliance — proving compliance without revealing sensitive data.'
      )
    ],
    assessmentQuestions: [
      { question: 'A ZK rollup\'s sequencer goes offline for 6 hours. During this time, no new transactions can be processed on L2. User funds are locked. What mechanism should protect users in this scenario?', options: ['The L1 bridge contract should have a forced exit mechanism allowing users to withdraw directly to L1', 'Users should be able to run their own sequencer as a backup', 'The ZK prover should automatically take over sequencer duties', 'Nothing — this is an accepted risk of using L2 solutions'], correctIndex: 0, explanation: 'Forced exit mechanisms are critical L2 safety features. They allow users to submit withdrawal proofs directly to the L1 contract, bypassing the sequencer entirely. Without this, a sequencer failure or censorship could permanently lock user funds.' }
    ]
  },
  {
    id: 'blockchain-forensics-advanced',
    number: 17,
    title: 'Advanced Blockchain Forensics & Law Enforcement',
    subtitle: 'Digital Evidence on an Immutable Ledger',
    description: 'Advanced forensics — cross-chain tracing, de-anonymization through timing analysis, dust attacks, and preparing blockchain evidence for court.',
    duration: '4-5 hours',
    concepts: [
      { title: 'Cross-Chain Forensic Tracing', explanation: 'Cross-chain movement via bridges, swaps, or exchanges creates forensic challenges. Requires bridge transaction correlation, exchange matching, and multi-chain timing analysis.', whyMatters: 'Lazarus Group moves stolen funds through 5+ chains. Cross-chain tracing requires specialized tooling and bridge mechanic knowledge.', commonMistakes: ['Stopping trace at chain boundaries', 'Not understanding bridge forensic implications', 'Relying on single analytics provider', 'Not correlating timestamps across chains'] },
      { title: 'Preparing Blockchain Evidence for Legal Proceedings', explanation: 'Court-ready evidence requires: chain of custody, hash-verified transactions, expert witness capability, addressing defense arguments on attribution.', whyMatters: 'Blockchain evidence is increasingly used in court. Proper preparation determines case success. SOC analysts may testify as expert witnesses.', commonMistakes: ['No chain of custody for analysis artifacts', 'Using explorer screenshots instead of node-verified data', 'Not anticipating shared wallet defense', 'Assuming courts understand blockchain'] }
    ],
    keyTerms: [
      { term: 'Dust Attack', definition: 'Sending tiny amounts to addresses to link them through spending behavior' },
      { term: 'Chain of Custody', definition: 'Documented history of evidence handling from collection to court presentation' },
      { term: 'Expert Witness', definition: 'Qualified professional who testifies about technical matters in legal proceedings' },
      { term: 'Cross-Chain Tracing', definition: 'Following fund flows across different blockchain networks' }
    ],
    labs: [
      lab('lab-adv-forensics', 'Advanced Blockchain Forensics', 'Multi-chain exploitation trace from exploit through laundering to exchange. Court-admissible report.', 'advanced', '80 min',
        ['Cross-chain fund tracing', 'Timing analysis for de-anonymization', 'Exchange deposit identification', 'Court-admissible forensic report'],
        [
          labStep('s1', 'Cross-Chain Trace', 'Trace exploit funds through a bridge to another chain', 'Correlate lock/mint events across chains', 'Cross-chain trace documented with transaction evidence'),
          labStep('s2', 'Timing Analysis', 'Apply timing analysis to de-anonymize mixer usage', 'Correlate deposit/withdrawal timestamps for statistical linkage', 'Timing correlations identified with confidence levels'),
          labStep('s3', 'Exchange Identification', 'Identify exchange deposit and prepare freeze request', 'Detect known exchange address interaction, prepare evidence', 'Exchange freeze request with complete evidence package'),
          labStep('s4', 'Court Report', 'Write court-admissible forensic report', 'Methodology, evidence chain, conclusions, expert statements', 'Professional forensic report meeting legal standards')
        ],
        ['What standards apply to blockchain digital evidence in court?', 'How do you establish confidence levels for timing-based de-anonymization?', 'What defense arguments should blockchain evidence anticipate?'],
        'Chainalysis provided expert testimony in the Silk Road trial, establishing blockchain evidence standards used in courts worldwide.',
        'Blockchain forensics maps to digital forensics standards (NIST 800-86) extended for distributed ledger evidence.'
      )
    ],
    assessmentQuestions: [
      { question: 'You\'re preparing blockchain evidence for a $10M theft case. Your analysis uses a block explorer screenshot showing the theft transaction. The defense attorney argues the screenshot could be fabricated. What is the proper forensic response?', options: ['Present the explorer URL so the jury can verify independently', 'Provide the raw transaction data verified against a full node you operate, with hash verification documenting the complete chain of custody', 'Get a second screenshot from a different block explorer for corroboration', 'Argue that block explorers are authoritative sources used by the industry'], correctIndex: 1, explanation: 'Node-verified data with hash verification and chain of custody documentation is the gold standard. Screenshots from third-party services can be fabricated or manipulated. Running your own node and verifying transaction hashes provides cryptographically provable evidence.' }
    ]
  },
  {
    id: 'blockchain-enterprise-integration',
    number: 18,
    title: 'Enterprise Blockchain & Secure Architecture',
    subtitle: 'Blockchain in the Enterprise SOC',
    description: 'Integrate blockchain security into enterprise SOC — monitoring corporate crypto treasury, securing enterprise chains (Hyperledger, Quorum), unified security posture.',
    duration: '4-5 hours',
    concepts: [
      { title: 'Enterprise Blockchain vs Public Blockchain Security', explanation: 'Enterprise blockchains (Hyperledger, Corda, Quorum) use permissioned networks. No 51% attacks, but insider threats, MSP compromise, and endorsement policy bypass become primary risks.', whyMatters: 'SOC teams must understand that permissioned blockchain security looks more like traditional enterprise security — access control, audit logging.', commonMistakes: ['Applying public blockchain threat models to enterprise', 'Not implementing MSP security', 'Ignoring traditional security for blockchain nodes', 'Not logging chaincode invocations'] },
      { title: 'Unified SOC: Traditional + Blockchain Monitoring', explanation: 'Modern SOC must monitor both traditional and blockchain assets — integrating monitoring tools with SIEM, unified classification, analyst training, blockchain IR playbooks.', whyMatters: 'As enterprises adopt blockchain, the SOC must expand coverage. A blind spot in blockchain monitoring is a gap in security posture.', commonMistakes: ['Treating blockchain as separate team', 'Not training SOC analysts on blockchain', 'No SIEM integration for blockchain tools', 'No blockchain entries in IR plan'] }
    ],
    keyTerms: [
      { term: 'Hyperledger Fabric', definition: 'Enterprise blockchain platform with permissioned membership and channel-based privacy' },
      { term: 'MSP', definition: 'Membership Service Provider — manages identity and access in enterprise blockchain' },
      { term: 'Chaincode', definition: 'Smart contract equivalent in Hyperledger Fabric' },
      { term: 'Endorsement Policy', definition: 'Rules defining which peers must approve a transaction in enterprise blockchain' }
    ],
    labs: [
      lab('lab-enterprise-soc', 'Enterprise Blockchain SOC Integration', 'Integrate blockchain monitoring into enterprise SOC — alerts, dashboards, IR procedures.', 'advanced', '65 min',
        ['Configure blockchain event forwarding', 'Create unified alert classification', 'Build monitoring dashboard', 'Develop blockchain IR playbook'],
        [
          labStep('s1', 'SIEM Integration', 'Configure blockchain events for SIEM ingestion', 'Set up log forwarding for node events, contract interactions, wallet activity', 'Blockchain events flowing into SIEM with proper parsing'),
          labStep('s2', 'Unified Classification', 'Map blockchain incidents to existing severity model', 'Add blockchain-specific categories to classification matrix', 'Unified classification covering both traditional and blockchain events'),
          labStep('s3', 'Monitoring Dashboard', 'Build blockchain security dashboard', 'Display wallet balances, contract interactions, bridge activity, compliance', 'Operational dashboard with real-time blockchain metrics'),
          labStep('s4', 'IR Playbook', 'Develop blockchain incident response playbook', 'Write procedures for wallet compromise, contract exploit, bridge anomaly', 'Complete IR playbook tested against simulated scenarios')
        ],
        ['How should blockchain events be integrated with existing SIEM data models?', 'What blockchain-specific severity categories are needed?', 'How do you train traditional SOC analysts on blockchain threats?'],
        'JPMorgan\'s Onyx division runs enterprise blockchain for $1B+ daily settlement with dedicated blockchain security monitoring.',
        'Enterprise blockchain security maps to NIST CSF across all five functions — Identify through Recover — with blockchain-specific controls.'
      )
    ],
    assessmentQuestions: [
      { question: 'Your enterprise runs both a Hyperledger Fabric supply chain network and manages a $20M crypto treasury on Ethereum. Your SOC currently only monitors traditional IT infrastructure. What is the most critical gap?', options: ['Lack of blockchain-specific SIEM rules for both the enterprise chain and the public chain treasury', 'Missing blockchain expertise on the SOC team', 'No unified incident classification covering blockchain events', 'All of the above — blockchain blind spots create systemic risk across the organization'], correctIndex: 3, explanation: 'All three gaps compound. Without blockchain SIEM rules, you can\'t detect threats. Without expertise, you can\'t triage them. Without classification, you can\'t prioritize them. Each gap alone is critical; together, they create complete organizational blind spot to blockchain-related threats.' }
    ]
  }
];
