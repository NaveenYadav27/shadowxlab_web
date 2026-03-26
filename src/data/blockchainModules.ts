// Blockchain + Cybersecurity curriculum modules for the Curriculum page
// Mirrors SOC module structure for consistent display

export type BlockchainStage = 'foundations' | 'smart_contracts' | 'defi_forensics' | 'web3_soc';

export interface BlockchainModule {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  stage: BlockchainStage;
  duration: string;
  labs: number;
  topics: string[];
}

export const blockchainStageInfo: Record<BlockchainStage, { name: string; icon: string; description: string }> = {
  foundations: { name: 'Blockchain Foundations', icon: '🔗', description: 'Cryptography, consensus, Merkle trees & distributed ledger architecture' },
  smart_contracts: { name: 'Smart Contract Security', icon: '📜', description: 'Solidity auditing, EVM internals, vulnerability patterns & formal verification' },
  defi_forensics: { name: 'DeFi & Crypto Forensics', icon: '🔍', description: 'DEX exploits, flash loans, chain analysis & transaction tracing' },
  web3_soc: { name: 'Web3 SOC Operations', icon: '🛡️', description: 'On-chain monitoring, incident response & enterprise blockchain governance' },
};

export const blockchainModules: BlockchainModule[] = [
  { id: 601, title: 'Blockchain Architecture & Foundations', subtitle: 'Distributed Ledger Technology', stage: 'foundations', duration: '5', labs: 4, description: 'Cryptographic hash functions, Merkle trees, consensus mechanisms, and immutable ledger fundamentals.', topics: ['SHA-256 & Keccak-256', 'Merkle Trees', 'PoW vs PoS vs BFT', 'Genesis Blocks & Forks'] },
  { id: 602, title: 'Wallet Security & Key Management', subtitle: 'Cryptographic Identity', stage: 'foundations', duration: '4', labs: 4, description: 'Public/private key pairs, HD wallets, seed phrases, hardware wallets & key compromise detection.', topics: ['ECDSA Signatures', 'HD Wallets (BIP-32/39/44)', 'Hardware vs Hot Wallets', 'Key Compromise IOCs'] },
  { id: 603, title: 'Bitcoin Protocol & Security', subtitle: 'UTXO Model Deep Dive', stage: 'foundations', duration: '4', labs: 4, description: 'UTXO model, Script language, SegWit, Lightning Network & Bitcoin-specific attack vectors.', topics: ['UTXO Transaction Model', 'Script & Multi-sig', 'SegWit & Lightning', '51% Attack Analysis'] },
  { id: 604, title: 'Ethereum & EVM Architecture', subtitle: 'Account Model & Gas Economics', stage: 'foundations', duration: '5', labs: 4, description: 'Account-based model, EVM opcodes, gas mechanics, state transitions & Ethereum 2.0 security.', topics: ['EOA vs Contract Accounts', 'EVM Opcode Security', 'Gas Economics', 'Beacon Chain & Validators'] },
  { id: 605, title: 'Smart Contract Fundamentals', subtitle: 'Solidity Security Patterns', stage: 'smart_contracts', duration: '5', labs: 4, description: 'Solidity development, common vulnerability patterns, access control, and secure coding practices.', topics: ['Solidity Basics', 'Reentrancy Attacks', 'Access Control Patterns', 'OpenZeppelin Standards'] },
  { id: 606, title: 'Smart Contract Vulnerability Analysis', subtitle: 'OWASP Smart Contract Top 10', stage: 'smart_contracts', duration: '5', labs: 4, description: 'Integer overflow, front-running, oracle manipulation, delegatecall exploits & formal verification.', topics: ['Integer Overflow/Underflow', 'Front-Running & MEV', 'Oracle Manipulation', 'Delegatecall Exploits'] },
  { id: 607, title: 'Smart Contract Auditing', subtitle: 'Static & Dynamic Analysis', stage: 'smart_contracts', duration: '5', labs: 4, description: 'Slither, Mythril, Echidna fuzzing, manual review methodologies & audit report writing.', topics: ['Slither Static Analysis', 'Mythril Symbolic Execution', 'Echidna Fuzzing', 'Audit Report Standards'] },
  { id: 608, title: 'Token Standards & Security', subtitle: 'ERC-20/721/1155 Attack Surface', stage: 'smart_contracts', duration: '4', labs: 4, description: 'Token standard vulnerabilities, approval exploits, NFT security & token bridge attack vectors.', topics: ['ERC-20 Approval Attacks', 'NFT Metadata Manipulation', 'Token Bridge Exploits', 'Wrapped Token Risks'] },
  { id: 609, title: 'DeFi Protocol Security', subtitle: 'AMM, Lending & Yield Farming', stage: 'defi_forensics', duration: '5', labs: 4, description: 'Uniswap/Aave/Compound security models, impermanent loss, liquidation cascades & protocol exploits.', topics: ['AMM Security Models', 'Flash Loan Attacks', 'Liquidation Cascades', 'Governance Token Exploits'] },
  { id: 610, title: 'Flash Loan Attack Analysis', subtitle: 'Economic Exploit Engineering', stage: 'defi_forensics', duration: '5', labs: 4, description: 'Flash loan mechanics, price oracle manipulation, sandwich attacks & MEV extraction analysis.', topics: ['Flash Loan Mechanics', 'Price Oracle Attacks', 'Sandwich Attacks', 'MEV Analysis'] },
  { id: 611, title: 'Crypto Forensics & Chain Analysis', subtitle: 'Transaction Tracing & Attribution', stage: 'defi_forensics', duration: '5', labs: 4, description: 'Blockchain explorers, address clustering, mixing service detection & cross-chain tracing.', topics: ['Transaction Graph Analysis', 'Address Clustering', 'Mixer/Tumbler Detection', 'Cross-Chain Tracing'] },
  { id: 612, title: 'DeFi Incident Investigation', subtitle: 'Post-Exploit Forensics', stage: 'defi_forensics', duration: '5', labs: 4, description: 'Real-world DeFi exploit reconstruction, fund tracing, evidence preservation & incident reporting.', topics: ['Exploit Reconstruction', 'Fund Flow Tracing', 'Evidence Preservation', 'Regulatory Reporting'] },
  { id: 613, title: 'Cross-Chain Security', subtitle: 'Bridges, Sidechains & L2 Risks', stage: 'defi_forensics', duration: '4', labs: 4, description: 'Bridge architecture vulnerabilities, L2 rollup security, cross-chain message verification & relay attacks.', topics: ['Bridge Attack Vectors', 'Rollup Security Models', 'Cross-Chain Messaging', 'Relay Attack Detection'] },
  { id: 614, title: 'Web3 Threat Landscape', subtitle: 'Phishing, Rug Pulls & Social Engineering', stage: 'web3_soc', duration: '4', labs: 4, description: 'Approval phishing, ice phishing, rug pull detection, malicious dApps & Web3 social engineering.', topics: ['Approval Phishing', 'Rug Pull Indicators', 'Malicious dApp Detection', 'Wallet Drainer Analysis'] },
  { id: 615, title: 'On-Chain Monitoring & Alerting', subtitle: 'Real-Time Blockchain SOC', stage: 'web3_soc', duration: '5', labs: 4, description: 'Setting up blockchain monitoring, alert rules for suspicious transactions, whale watching & anomaly detection.', topics: ['On-Chain Alert Rules', 'Whale Movement Detection', 'Anomaly Detection Models', 'Real-Time Dashboards'] },
  { id: 616, title: 'Blockchain Incident Response', subtitle: 'Containment & Recovery Playbooks', stage: 'web3_soc', duration: '5', labs: 4, description: 'IR playbooks for crypto theft, smart contract exploits, bridge hacks & coordinated response workflows.', topics: ['Crypto IR Playbooks', 'Contract Pause Procedures', 'Asset Freezing Coordination', 'Post-Incident Review'] },
  { id: 617, title: 'Regulatory Compliance & AML', subtitle: 'FATF, MiCA & Travel Rule', stage: 'web3_soc', duration: '4', labs: 4, description: 'Anti-money laundering in crypto, Travel Rule compliance, VASP obligations & regulatory reporting.', topics: ['FATF Travel Rule', 'MiCA Compliance', 'KYC/AML for VASPs', 'SAR Filing for Crypto'] },
  { id: 618, title: 'Enterprise Blockchain Governance', subtitle: 'Policy, Risk & Program Management', stage: 'web3_soc', duration: '4', labs: 4, description: 'Building enterprise blockchain security programs, risk frameworks, vendor assessment & maturity models.', topics: ['Blockchain Risk Framework', 'Vendor Security Assessment', 'Security Maturity Model', 'Board Reporting'] },
];

export const getBlockchainModulesByStage = (stage: BlockchainStage): BlockchainModule[] =>
  blockchainModules.filter(m => m.stage === stage);
