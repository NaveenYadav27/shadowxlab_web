// SHADOWXLAB — Blockchain-Specific Interview Questions
// ISC2-level questions for blockchain security career roles

import { StageQuestion, InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { MCQOption } from '@/interview-ecology/data/questionBank';
import { ExperienceLevel, getExperienceConfig } from '@eops/types/interviewTypes';
import { Incident, ChangeRequest, Risk, AuditFinding, Vulnerability, VendorRisk, ConfigurationItem } from '@eops/types/enterprise';

function seededShuffle<T>(arr: T[], seed: string): T[] {
  const result = [...arr];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  for (let i = result.length - 1; i > 0; i--) {
    hash = ((hash << 5) - hash + i) | 0;
    const j = Math.abs(hash) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function shuffle(options: MCQOption[], qId: string): MCQOption[] {
  return seededShuffle(options, qId).map((o, i) => ({ ...o, id: String.fromCharCode(97 + i) }));
}

interface EnterpriseState {
  incidents: Incident[];
  vulnerabilities: Vulnerability[];
  risks: Risk[];
  changeRequests: ChangeRequest[];
  auditFindings: AuditFinding[];
  vendorRisks: VendorRisk[];
  configurationItems: ConfigurationItem[];
}

interface RoleQuestionTemplate {
  stage: InterviewStageId;
  depthLevels: ('surface' | 'operational' | 'strategic')[];
  generate: (state: EnterpriseState, level: ExperienceLevel) => StageQuestion | null;
}

// ──── BLOCKCHAIN SECURITY QUESTIONS ────
export const BLOCKCHAIN_SECURITY_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-reentrancy-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'A smart contract audit reveals a function that calls an external contract before updating its own state. What vulnerability class does this represent?'
          : cfg.questionDepth === 'operational'
          ? 'During a smart contract audit, you find a withdraw() function that sends ETH via call() before decrementing the user balance. The contract holds 5,000 ETH. What is your complete assessment and remediation recommendation?'
          : 'Your organization\'s DeFi protocol has been live for 6 months with $200M TVL. A security researcher reports a potential reentrancy vector in the reward distribution mechanism. How do you balance disclosure, remediation, and business continuity?',
        whyItMatters: 'Reentrancy is the #1 smart contract vulnerability — responsible for the DAO hack ($60M) and countless DeFi exploits.',
        interviewerTip: 'Tests understanding of EVM execution model and state management.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Reentrancy vulnerability — the external call can re-enter the function before state is updated, allowing repeated withdrawals against the same balance'
            : cfg.questionDepth === 'operational'
            ? 'Critical reentrancy: the call() allows the recipient to re-enter withdraw() before balance is decremented. Remediate with checks-effects-interactions pattern: decrement balance BEFORE the call. Additionally, add a ReentrancyGuard mutex. Recommend emergency pause, patch, and re-audit before resuming'
            : 'Implement coordinated disclosure: (1) Verify the vector privately, (2) Deploy emergency pause if exploitable, (3) Patch and re-audit with the researcher, (4) Issue a post-mortem and bug bounty reward — transparency builds protocol trust while responsible handling prevents exploit front-running',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Reentrancy occurs when external calls execute before state updates, allowing recursive exploitation.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. The checks-effects-interactions pattern combined with a mutex guard provides defense-in-depth. Emergency pause prevents exploitation during remediation.'
            : 'Correct. Coordinated disclosure balances security urgency with business continuity while maintaining community trust.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Integer overflow — the external call could cause arithmetic overflow in the balance calculation, allowing unlimited withdrawals'
            : cfg.questionDepth === 'operational'
            ? 'Medium severity — add a require() check after the call() to verify the balance was decremented correctly. No need for emergency action since reentrancy requires sophisticated attacker capabilities'
            : 'Immediately deploy a hotfix without pausing — pausing the protocol would cause TVL flight and token price crash, which is worse than the potential exploit risk',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Integer overflow is a different vulnerability class. The pattern described — external call before state update — is specifically reentrancy.'
            : cfg.questionDepth === 'operational'
            ? 'Post-call checks don\'t prevent reentrancy — the damage occurs DURING the recursive calls. Also, reentrancy attacks are well-documented with open-source exploit templates, making them accessible to attackers.'
            : 'Deploying unaudited hotfixes to live DeFi protocols is extremely risky — a flawed fix could introduce new vulnerabilities or lock funds. Pausing is the responsible choice for critical vulnerabilities.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Front-running vulnerability — miners can see the transaction in the mempool and execute it first, draining the contract balance'
            : cfg.questionDepth === 'operational'
            ? 'Implement a 24-hour timelock on all withdrawals as the primary fix — this prevents reentrancy by adding a delay between request and execution, and notify users of the new withdrawal process'
            : 'Keep the vulnerability confidential indefinitely and patch silently — public disclosure would invite copycat attacks on similar protocols and damage the broader DeFi ecosystem',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Front-running involves transaction ordering manipulation, not recursive execution. The described pattern is reentrancy.'
            : cfg.questionDepth === 'operational'
            ? 'Timelocks address front-running, not reentrancy. A reentrancy attack completes within a single transaction — the timelock delay is irrelevant.'
            : 'Silent patching violates responsible disclosure norms and may violate regulations. If discovered, it destroys protocol credibility. Post-mortem transparency is industry standard.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Access control vulnerability — the function lacks proper authentication, allowing any address to call the withdrawal function'
            : cfg.questionDepth === 'operational'
            ? 'Switch from call() to transfer() since transfer() limits gas to 2300, preventing reentrancy. This is the recommended permanent fix for all Solidity contracts'
            : 'Transfer all TVL to a new contract immediately without pausing — this removes funds from the vulnerable contract while maintaining protocol uptime and user access',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Access control is about who can call a function. Reentrancy is about execution order — even authorized callers can exploit it.'
            : cfg.questionDepth === 'operational'
            ? 'transfer() gas limit was a workaround but is now discouraged (EIP-1884 changed gas costs). The checks-effects-interactions pattern is the proper architectural fix.'
            : 'Migrating $200M without pausing risks front-running by attackers who could drain funds during the migration transaction. Pause-first is essential.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-flash-loan-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'What is a flash loan attack in DeFi, and why is it uniquely dangerous compared to traditional financial attacks?'
          : cfg.questionDepth === 'operational'
          ? 'A DeFi protocol using a single DEX as its price oracle was exploited via flash loan. The attacker borrowed $50M, manipulated the pool price, and extracted $8M in profit — all in one transaction. What systemic failures enabled this?'
          : 'As Head of Blockchain Security, you\'re designing the oracle strategy for a new lending protocol. How do you architect price feeds to be flash-loan resistant while maintaining decentralization?',
        whyItMatters: 'Flash loan attacks have caused over $1B in DeFi losses — understanding them is essential for any Web3 security role.',
        interviewerTip: 'Tests understanding of DeFi composability risk and oracle manipulation.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Flash loans provide uncollateralized capital within a single transaction — attackers can manipulate markets, exploit price oracles, and extract profit with zero upfront capital and zero risk since failed transactions simply revert'
            : cfg.questionDepth === 'operational'
            ? 'Three systemic failures: (1) Single-source price oracle — no aggregation or TWAP, (2) No flash-loan resistance — oracle reads spot price which is manipulable within a transaction, (3) No circuit breakers — the protocol accepted the manipulated price without deviation checks'
            : 'Multi-layered oracle architecture: (1) Chainlink TWAP as primary feed with heartbeat monitoring, (2) Uniswap V3 TWAP as secondary with configurable window, (3) On-chain deviation circuit breaker — reject prices >5% off the TWAP median, (4) Governance-controlled fallback oracle for edge cases',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. The atomic nature of flash loans (borrow + exploit + repay in one tx) with zero capital risk is what makes them uniquely dangerous.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. All three failures compound: single oracle + no TWAP + no deviation check = trivially exploitable with a flash loan.'
            : 'Correct. Defense-in-depth oracle strategy with TWAP, aggregation, and circuit breakers provides flash-loan resistance while maintaining decentralization.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Flash loans are essentially the same as traditional margin trading — the danger is the leverage amplification which can cause large market movements'
            : cfg.questionDepth === 'operational'
            ? 'The primary failure was insufficient liquidity in the DEX pool — with deeper liquidity, the flash loan amount would not have been sufficient to move the price significantly enough to profit'
            : 'Use a centralized price feed API controlled by the protocol team — this eliminates on-chain manipulation entirely and is the most reliable approach for accurate pricing',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Flash loans are fundamentally different from margin trading — they require no collateral and exist only within a single transaction. Traditional margin has ongoing position risk.'
            : cfg.questionDepth === 'operational'
            ? 'Liquidity depth helps but doesn\'t solve the root cause. Any spot-price oracle without TWAP is manipulable — the attacker just needs more capital (which flash loans provide unlimitedly).'
            : 'Centralized price feeds create a single point of failure and trust assumption. If the API is compromised or the team is malicious, all protocol funds are at risk. This contradicts DeFi\'s trust model.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Flash loans are dangerous because they bypass KYC/AML requirements — attackers can use them anonymously without any identity verification, making them untraceable'
            : cfg.questionDepth === 'operational'
            ? 'The failure was purely in the flash loan provider — they should have implemented borrower verification and transaction purpose screening to prevent malicious use of their lending facility'
            : 'Implement a 1-block delay on all oracle reads — require that the price used for liquidations and borrows is from the previous block, making same-block manipulation impossible',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'KYC isn\'t the issue. Flash loans are dangerous because of their atomic, risk-free nature — even with identity, the economic exploit remains valid.'
            : cfg.questionDepth === 'operational'
            ? 'Flash loan providers can\'t determine transaction intent — lending is permissionless by design. The vulnerability is in the consuming protocol\'s oracle design, not the lending protocol.'
            : '1-block delay helps with same-block manipulation but introduces its own risks — stale prices during volatile markets can enable undercollateralized borrows or unfair liquidations. TWAP provides smoother protection.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Flash loans allow attackers to permanently drain liquidity pools because the borrowed amount never needs to be repaid — the protocol absorbs the loss'
            : cfg.questionDepth === 'operational'
            ? 'The root cause was the DEX itself — decentralized exchanges are inherently insecure for price discovery and should not be used by any protocol that requires accurate asset pricing'
            : 'Simply use the highest price from any 5 oracles — maximum price ensures the protocol never undervalues collateral and protects against all manipulation attempts',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Flash loans MUST be repaid within the same transaction or the entire transaction reverts. The attacker profits from market manipulation, not from keeping the loan.'
            : cfg.questionDepth === 'operational'
            ? 'DEXes are fundamental to DeFi price discovery. The issue is using spot price vs TWAP, not DEXes themselves. Many protocols safely use DEX TWAPs.'
            : 'Taking the maximum price creates the opposite vulnerability — an attacker could inflate one oracle to over-value collateral and borrow against it. Median or weighted average with deviation checks is correct.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-bridge-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Cross-chain bridges have suffered over $2B in hacks. What makes bridges such high-value targets compared to single-chain protocols?'
          : cfg.questionDepth === 'operational'
          ? 'Your team discovers that a cross-chain bridge validator set has been compromised — 3 of 5 validators appear to be signing fraudulent withdrawal proofs. The bridge holds $150M in locked assets. What is your incident response plan?'
          : 'The board asks you to evaluate whether your organization should build its own bridge or integrate with an existing one. What security framework do you use to assess this decision?',
        whyItMatters: 'Bridge exploits (Ronin: $625M, Wormhole: $320M, Nomad: $190M) represent the largest single-incident losses in crypto history.',
        interviewerTip: 'Tests understanding of cross-chain trust assumptions and multi-chain security architecture.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Bridges concentrate massive TVL while expanding the attack surface across multiple chains — they must secure consensus mechanisms, validator sets, smart contracts, and cross-chain message verification simultaneously, any single failure drains all locked funds'
            : cfg.questionDepth === 'operational'
            ? 'Immediate actions: (1) Emergency pause bridge withdrawals, (2) Alert remaining honest validators to revoke compromised keys, (3) Coordinate with destination chain teams to freeze fraudulent withdrawals if possible, (4) Engage forensics to determine compromise vector, (5) Public communication within 1 hour — transparency prevents panic selling that worsens losses'
            : 'Evaluate using a trust-minimization framework: (1) Validator decentralization and key management, (2) Fraud proof vs validity proof architecture, (3) Upgrade mechanism and timelock governance, (4) Bug bounty and audit history, (5) Insurance coverage and incident response SLA. Building custom bridges is almost never justified — the security engineering cost exceeds integration risk for most organizations',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Bridges are high-value due to TVL concentration and multi-surface attack exposure across chains.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. The response prioritizes asset protection (pause), key revocation, cross-chain coordination, and transparent communication.'
            : 'Correct. Trust-minimization framework provides systematic evaluation, and the build-vs-integrate decision should be biased toward integration due to bridge security complexity.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Bridges are high-value targets primarily because they are newer technology with less battle-tested code — once bridges mature, they will become as secure as single-chain DEXes'
            : cfg.questionDepth === 'operational'
            ? 'Focus on identifying and replacing the 3 compromised validators before taking any public action — pausing the bridge would cause token de-pegging and market panic, which could exceed the exploit loss'
            : 'Build a custom bridge — third-party bridges introduce supply chain risk and you have no control over their security updates, validator selection, or incident response processes',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Maturity helps, but bridges have fundamental architectural complexity that single-chain protocols don\'t — cross-chain trust assumptions and multi-surface exposure are inherent, not just growing pains.'
            : cfg.questionDepth === 'operational'
            ? 'Leaving the bridge operational while 3/5 validators are compromised means the attackers have signing majority and can drain ALL funds. Pause is non-negotiable when validator majority is compromised.'
            : 'Custom bridges require ongoing security maintenance for every supported chain. Most organizations lack the specialized expertise — integration with audited, battle-tested bridges is more secure.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Bridges are targeted because they process the highest transaction volume in DeFi — more transactions means more opportunities for attackers to find and exploit edge cases in transaction processing'
            : cfg.questionDepth === 'operational'
            ? 'Immediately rotate all 5 validator keys and deploy a new validator set — this eliminates the compromised validators without needing to identify which specific ones are malicious'
            : 'Use a quantitative risk model based solely on TVL-to-bug-bounty ratio — bridges with higher bounty relative to TVL are economically rational to trust since attackers would choose the bounty over the exploit',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Transaction volume isn\'t the primary risk factor — bridges are targeted for their concentrated locked funds, not transaction throughput.'
            : cfg.questionDepth === 'operational'
            ? 'Rotating ALL keys without pausing first leaves a window where compromised validators can still sign. Also, you lose forensic evidence about the compromise vector. Pause first, then rotate.'
            : 'Bug bounty ratios are one data point but insufficient — many exploits involve nation-state actors (Lazarus Group) who don\'t respond to economic incentives. Security architecture matters more than bounty size.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Bridges are actually no more risky than regular DeFi protocols — the large hack amounts are simply because bridges hold more money, but the probability of exploit is the same'
            : cfg.questionDepth === 'operational'
            ? 'Contact law enforcement immediately and wait for their guidance before taking any technical action — premature pause or key rotation could interfere with their investigation and reduce chances of fund recovery'
            : 'Mandate that all cross-chain transfers go through a centralized custodian with full KYC — this eliminates bridge smart contract risk entirely and provides regulatory compliance',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Bridges have fundamentally larger attack surfaces — multi-chain consensus, validator sets, and cross-chain message integrity add complexity that single-chain protocols don\'t face.'
            : cfg.questionDepth === 'operational'
            ? 'Waiting for law enforcement while validators are compromised means funds continue to be drained. Technical containment (pause) must happen immediately — law enforcement can investigate after assets are secured.'
            : 'Centralized custody contradicts the purpose of decentralized bridges and introduces custodial risk, regulatory jurisdiction issues, and single points of failure.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-onchain-forensics-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'operational'
          ? 'After a $5M DeFi exploit, you trace stolen funds through 3 hops to a Tornado Cash deposit. What forensic techniques can you still apply to track the attacker despite the mixer?'
          : 'Your organization needs to build an on-chain threat monitoring capability. How do you architect a Web3 SOC that detects exploits in real-time before funds are fully exfiltrated?',
        whyItMatters: 'On-chain forensics requires understanding of blockchain transparency, mixer limitations, and real-time monitoring capabilities.',
        interviewerTip: 'Tests practical chain analysis skills and understanding of privacy tool limitations.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'operational'
            ? 'Apply temporal analysis (correlate deposit/withdrawal timing), amount analysis (match input/output values accounting for fees), wallet clustering on pre-mixer addresses, and monitor known withdrawal patterns — Tornado Cash provides privacy but is not perfectly anonymous when users make operational mistakes'
            : 'Architecture: (1) Forta bot network for real-time contract monitoring, (2) Mempool monitoring for front-running detection, (3) Large transfer alerting with ML-based anomaly detection, (4) Integration with Chainalysis for address risk scoring, (5) 24/7 on-call with pre-approved emergency pause authority — detection-to-response under 5 minutes',
            isCorrect: true, explanation: cfg.questionDepth === 'operational'
            ? 'Correct. Mixer privacy degrades through user errors — timing correlation, amount matching, and pre-mixer clustering are proven de-anonymization techniques used by Chainalysis and law enforcement.'
            : 'Correct. Web3 SOC requires on-chain monitoring (Forta), mempool visibility, ML anomaly detection, and critically — pre-approved pause authority to act within the exploit window.'
          },
          { id: 'b', label: cfg.questionDepth === 'operational'
            ? 'Once funds enter Tornado Cash, forensic investigation is effectively complete — the mixer provides cryptographic privacy guarantees that make tracing impossible with current technology. Focus resources on the exploit vector instead'
            : 'Deploy a traditional SIEM with blockchain node log ingestion — existing SOC tools and processes translate directly to Web3 monitoring, just with different data sources',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Tornado Cash privacy is NOT cryptographically perfect in practice. Users make operational errors (unique amounts, timing patterns, address reuse) that enable statistical de-anonymization.'
            : 'Traditional SIEMs lack native understanding of smart contract interactions, MEV, and on-chain state changes. Web3 monitoring requires specialized tools like Forta and mempool analyzers.'
          },
          { id: 'c', label: cfg.questionDepth === 'operational'
            ? 'Submit a governance proposal to Tornado Cash to blacklist the attacker\'s deposit — decentralized protocols have community-driven compliance mechanisms that can reverse mixer operations'
            : 'Focus exclusively on post-exploit forensics rather than real-time detection — the speed of blockchain transactions makes pre-exfiltration detection impractical with current technology',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Tornado Cash (especially after OFAC sanctions and the immutable pool deployment) cannot selectively blacklist deposits. This is not a viable forensic technique.'
            : 'Pre-exfiltration detection IS possible — many exploits involve multiple transactions or mempool visibility. Forta has detected exploits in real-time, and emergency pause has saved funds in several documented cases.'
          },
          { id: 'd', label: cfg.questionDepth === 'operational'
            ? 'Use blockchain rollback — contact the chain\'s validator set and request a state reversion to before the exploit, similar to the Ethereum DAO fork, to recover the stolen funds directly'
            : 'Outsource Web3 monitoring entirely to a blockchain analytics vendor — building in-house Web3 SOC capability is unnecessary when vendors provide comprehensive coverage',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Chain rollbacks are extraordinary measures that destroy finality guarantees. Post-DAO-fork, the community consensus is strongly against rollbacks except for existential chain threats.'
            : 'Full outsourcing means no internal expertise for rapid response. Hybrid model (vendor tools + internal analysts with pause authority) is essential — vendors can\'t execute your emergency pause.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'manager', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-consensus-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'What is a 51% attack on a Proof-of-Work blockchain, and which chains are most vulnerable?'
          : cfg.questionDepth === 'operational'
          ? 'Your exchange lists a PoW altcoin with low hashrate. Intelligence suggests a mining pool is accumulating >40% hashrate. What security controls do you implement?'
          : 'As CISO of a crypto exchange, how do you build a framework for evaluating blockchain consensus security before listing new assets?',
        whyItMatters: 'Consensus attacks have resulted in double-spend losses on ETC, BTG, and other chains — exchanges bear the financial risk.',
        interviewerTip: 'Tests understanding of blockchain consensus security and risk management.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'A 51% attack occurs when an entity controls majority hashrate, enabling double-spend attacks by mining a longer private chain. Low-hashrate PoW chains (ETC, BTG) are most vulnerable since renting attack hashrate is economically feasible'
            : cfg.questionDepth === 'operational'
            ? 'Increase confirmation requirements from 12 to 100+ blocks, implement deposit amount limits, add manual review for large withdrawals, set up hashrate distribution monitoring with automated alerting at 35%+ concentration, and prepare to temporarily halt deposits/withdrawals if >45% is reached'
            : 'Framework components: (1) Nakamoto coefficient / validator decentralization score, (2) Cost-of-attack calculation (hashrate rental cost vs potential double-spend profit), (3) Historical attack record, (4) Finality mechanism analysis (probabilistic vs deterministic), (5) Community response capability assessment — codify minimum thresholds for each metric before listing',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. 51% attacks exploit PoW consensus by mining secret chains for double-spending. Economic feasibility on low-hashrate chains makes them practical targets.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Defense-in-depth: increased confirmations, amount limits, monitoring, and prepared halt procedures. Each layer reduces risk at different stages of an attack.'
            : 'Correct. Systematic evaluation framework with quantitative thresholds prevents subjective listing decisions and ensures consistent security standards.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'A 51% attack means an attacker controls 51% of all coins, giving them voting power to approve fraudulent transactions on any blockchain including Bitcoin and Ethereum'
            : cfg.questionDepth === 'operational'
            ? 'Delist the asset immediately — any chain vulnerable to 51% attack should not be listed on a reputable exchange regardless of trading volume or user demand'
            : 'Simply require all listed chains to be Proof-of-Stake — PoS eliminates 51% attacks entirely, making consensus security evaluation unnecessary for staking-based chains',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? '51% refers to hashrate (computing power), not coin ownership. Also, Bitcoin\'s massive hashrate makes 51% attacks economically impractical, unlike small PoW chains.'
            : cfg.questionDepth === 'operational'
            ? 'Immediate delisting based on theoretical vulnerability is overly aggressive — many actively traded chains have managed 51% risk through confirmation policies. Risk management, not binary accept/reject.'
            : 'PoS has its own attack vectors — validator collusion, long-range attacks, nothing-at-stake. Consensus security evaluation is necessary for ALL mechanism types, not just PoW.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'A 51% attack only works on private/permissioned blockchains — public chains like Bitcoin are immune because anyone can join the mining network'
            : cfg.questionDepth === 'operational'
            ? 'The 40% hashrate concentration is not a concern until it actually exceeds 50% — implement monitoring but no operational changes are needed at the 40% threshold'
            : 'Rely on the blockchain project team\'s self-assessment of their consensus security — they understand their own protocol best and can provide accurate security guarantees',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Public PoW chains ARE vulnerable to 51% attacks — Ethereum Classic suffered multiple confirmed 51% attacks. Bitcoin is resistant due to hashrate magnitude, not architectural immunity.'
            : cfg.questionDepth === 'operational'
            ? '40% is already in the danger zone — an attacker at 40% has meaningful reorg probability over short block ranges and can achieve 51% with a small hashrate rental supplement. Proactive controls are essential.'
            : 'Self-assessment creates conflict of interest — projects are incentivized to overstate security. Independent evaluation with quantitative metrics is essential for exchange risk management.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'A 51% attack allows the attacker to steal coins from any wallet on the blockchain by rewriting transaction history back to the genesis block'
            : cfg.questionDepth === 'operational'
            ? 'Purchase mining hardware to add our own hashrate to the network, reducing the pool\'s percentage — this directly addresses the concentration risk while supporting the chain\'s security'
            : 'Use a purely quantitative model based on market capitalization — chains above $1B market cap have sufficient economic security by default and don\'t need additional consensus evaluation',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? '51% attacks enable double-spending, not arbitrary theft. The attacker can\'t steal from wallets — they can only reverse their own transactions by mining a longer chain.'
            : cfg.questionDepth === 'operational'
            ? 'An exchange should not become a miner to secure a listed asset — this creates conflicts of interest and is not a scalable security strategy. Risk controls at the exchange layer are appropriate.'
            : 'Market cap doesn\'t directly correlate with consensus security — a high-cap PoW chain with low hashrate (e.g., post-merge tokens) can still be attacked cheaply.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'ciso', depthLevels: ['operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-regulatory-${level}`;
      return {
        id, category: 'governance', difficulty: Math.min(cfg.difficultyRange[1], 9),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'operational'
          ? 'Your organization operates a DeFi protocol that falls under upcoming MiCA (Markets in Crypto-Assets) regulation. The compliance team says smart contracts can\'t be "compliant" because they\'re immutable. How do you bridge this gap?'
          : 'As CISO, the board asks: "Should we integrate blockchain into our enterprise systems?" What security-first evaluation framework do you present?',
        whyItMatters: 'Blockchain regulatory compliance is the fastest-growing challenge in Web3 security — bridging code immutability with regulatory requirements requires architectural innovation.',
        interviewerTip: 'Tests ability to bridge technical blockchain constraints with regulatory requirements.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'operational'
            ? 'Architect compliance at the proxy/governance layer: use upgradeable proxy patterns (UUPS/Transparent) with timelock governance for regulatory updates, implement on-chain KYC hooks via soul-bound tokens or allowlists, and maintain an off-chain compliance layer for DSAR/right-to-erasure requirements that can\'t exist on-chain'
            : 'Present a 5-dimension framework: (1) Use-case validation — does blockchain solve a real problem vs database?, (2) Consensus and finality guarantees vs business SLA requirements, (3) Key management and custody architecture, (4) Regulatory exposure analysis per jurisdiction, (5) Smart contract lifecycle security — audit, monitoring, upgrade, and incident response capabilities. Recommend starting with permissioned/hybrid chains for enterprise use cases',
            isCorrect: true, explanation: cfg.questionDepth === 'operational'
            ? 'Correct. Proxy patterns enable upgradability for compliance, on-chain hooks enable permissioned access, and off-chain layers handle requirements incompatible with blockchain immutability.'
            : 'Correct. The security-first framework evaluates blockchain adoption through risk lenses rather than hype — validating actual need, architectural fit, key management, regulatory exposure, and ongoing security lifecycle.'
          },
          { id: 'b', label: cfg.questionDepth === 'operational'
            ? 'Deploy all smart contracts as non-upgradeable to maximize decentralization — regulatory compliance should be handled entirely off-chain through terms of service and user agreements, not through code modifications'
            : 'Recommend immediate adoption of public Ethereum for all enterprise use cases — it has the largest developer ecosystem and security community, making it the safest choice for enterprise blockchain integration',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Non-upgradeable contracts can\'t adapt to regulatory changes — MiCA and similar regulations will evolve, and the protocol must be able to implement new requirements without full redeployment.'
            : 'Public Ethereum exposes enterprise data and transactions to public visibility, has unpredictable gas costs, and may not meet regulatory requirements for data residency. Enterprise use cases often require permissioned or hybrid approaches.'
          },
          { id: 'c', label: cfg.questionDepth === 'operational'
            ? 'Lobby regulators to create blockchain-specific exemptions — smart contract immutability is a feature, not a bug, and regulation should adapt to technology rather than technology adapting to regulation'
            : 'Advise against any blockchain adoption — the technology is too immature for enterprise use, security risks outweigh benefits, and the regulatory landscape is too uncertain to invest in blockchain infrastructure',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Regulatory engagement is valid long-term but not a compliance strategy. Organizations must demonstrate compliance with CURRENT regulations while advocating for sensible future policy.'
            : 'Blanket rejection ignores legitimate use cases (supply chain provenance, cross-border settlement, audit trails). A security-first evaluation framework identifies where blockchain adds value vs where it doesn\'t.'
          },
          { id: 'd', label: cfg.questionDepth === 'operational'
            ? 'Migrate the protocol to a centralized server architecture that simulates blockchain behavior — this provides the UX of DeFi while enabling full regulatory compliance through traditional database controls'
            : 'Focus the evaluation entirely on cost savings — if blockchain reduces infrastructure costs by 20%+, the security risks are acceptable. Present a pure ROI analysis to the board',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'A centralized system simulating blockchain eliminates all of blockchain\'s actual benefits (trustlessness, censorship resistance, composability). If centralization is acceptable, use a traditional database.'
            : 'Security evaluation cannot be reduced to ROI. A 20% cost saving is meaningless if a smart contract exploit causes $50M in losses. Security must be evaluated independently before considering economics.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'hr', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-ethics-${level}`;
      return {
        id, category: 'behavioral', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 6),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'During a smart contract audit, you discover a critical vulnerability in a live DeFi protocol with $100M TVL. The protocol team asks you to keep it confidential until they can patch it. What do you do?'
          : cfg.questionDepth === 'operational'
          ? 'You\'re auditing a client\'s smart contract and realize the same vulnerability pattern exists in a competitor\'s widely-used protocol. You have no contractual relationship with the competitor. What are your ethical obligations?'
          : 'Your blockchain security firm discovers that a sanctioned entity is using a DeFi protocol your team audited and certified as secure. The protocol is decentralized and cannot block specific users. What is your responsibility?',
        whyItMatters: 'Blockchain security ethics are complex — balancing responsible disclosure, user protection, and decentralization principles requires nuanced judgment.',
        interviewerTip: 'Tests ethical reasoning and professional responsibility in Web3 context.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Follow responsible disclosure: agree to a reasonable embargo period (48-72 hours max for critical severity), document the vulnerability formally, and make clear that if no patch is deployed within the window, you will disclose publicly to protect users'
            : cfg.questionDepth === 'operational'
            ? 'Attempt responsible disclosure to the competitor through their security contact or bug bounty program — even without a contractual relationship, the professional obligation to prevent user harm supersedes business boundaries. Document your disclosure attempt regardless of their response'
            : 'Consult legal counsel on sanctions compliance obligations, document your findings, and proactively report to relevant authorities (OFAC). Your audit certification covered code security, not user identity — but you have a duty to report known sanctions violations you become aware of',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Responsible disclosure with a firm timeline protects users while giving the team reasonable time to patch.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Professional ethics in security extend beyond contractual boundaries — if you can prevent harm, you should attempt to. Documentation protects you regardless.'
            : 'Correct. Sanctions compliance is a legal obligation that supersedes decentralization principles. Proactive reporting and legal consultation is the responsible approach.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Immediately publish the vulnerability on Twitter to warn users — full and immediate transparency is the highest ethical standard, and any delay puts $100M at risk'
            : cfg.questionDepth === 'operational'
            ? 'Keep the finding confidential — disclosing vulnerabilities in a competitor\'s protocol without a contractual relationship could expose your firm to legal liability and damage your client\'s competitive position'
            : 'Take no action — your audit certified the code, not the users. Decentralized protocols are permissionless by design, and it\'s not your responsibility to enforce sanctions on protocols you didn\'t build',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Immediate public disclosure before the team can patch enables attackers to exploit the vulnerability. Responsible disclosure balances transparency with protection.'
            : cfg.questionDepth === 'operational'
            ? 'Staying silent when you know users are at risk violates professional security ethics. Legal risk from good-faith disclosure is minimal compared to the reputational risk of knowing and staying silent.'
            : 'Willful blindness to sanctions violations creates significant legal exposure for your firm. "Not my responsibility" is not a valid defense when you have direct knowledge of the violation.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Keep it confidential indefinitely as the client requested — your NDA and professional relationship require you to respect the client\'s wishes about their own code, regardless of the timeline'
            : cfg.questionDepth === 'operational'
            ? 'Sell the vulnerability information to the competitor through a vulnerability marketplace — this monetizes your finding while ensuring the competitor learns about it through legitimate channels'
            : 'Publicly distance your firm from the protocol by revoking your audit certification — this signals to the market that something is wrong without you directly being involved in sanctions enforcement',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'NDAs don\'t override ethical obligations to protect users from critical vulnerabilities. Professional standards require disclosure timelines for critical findings.'
            : cfg.questionDepth === 'operational'
            ? 'Selling vulnerability information creates perverse incentives and may violate computer fraud laws. Responsible disclosure is the ethical standard, not commercial exploitation.'
            : 'Revoking certification without explanation creates market panic without solving the sanctions issue. Direct reporting to authorities is the correct legal and ethical action.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Exploit the vulnerability yourself to drain the contract as a "white hat" rescue — move all $100M to a safe address and return it after the team deploys a fix'
            : cfg.questionDepth === 'operational'
            ? 'Post the vulnerability details anonymously on a security forum — this ensures the information reaches the competitor\'s security team without creating any direct connection to your firm'
            : 'Implement sanctions screening in your firm\'s audit process — refuse to audit any protocol that doesn\'t implement on-chain KYC, even if this means losing most DeFi clients',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? '"White hat" exploitation without authorization is legally risky and ethically questionable — you\'re taking custody of $100M without consent. Coordinate with the team instead.'
            : cfg.questionDepth === 'operational'
            ? 'Anonymous disclosure is unreliable — it may not reach the right team, provides no accountability, and could be mistaken for an attacker\'s reconnaissance activity.'
            : 'Refusing all non-KYC protocols is an extreme position that doesn\'t address the specific sanctions issue and would eliminate most of the DeFi audit market unnecessarily.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'manager', depthLevels: ['surface', 'operational'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-wallet-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 6),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'Your organization manages $50M in crypto assets. What key management architecture provides the best balance of security and operational efficiency?'
          : 'A hot wallet private key has been compromised. The wallet holds $2M in various tokens across 3 chains. What is your incident response procedure?',
        whyItMatters: 'Key management is the foundation of blockchain security — compromised keys mean immediate, irreversible loss of funds.',
        interviewerTip: 'Tests practical key management and custody security knowledge.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Tiered custody architecture: cold storage multisig (3-of-5) for 90% of assets with geographically distributed key holders, warm wallet with hardware security module (HSM) for daily operations (8%), and hot wallet with strict transaction limits for automated processes (2%)'
            : 'Immediate parallel response across all 3 chains: (1) Transfer remaining funds from compromised wallet to pre-staged emergency cold wallet, (2) Revoke all token approvals from compromised address, (3) Monitor mempool for attacker transactions, (4) Rotate all related keys and update all systems referencing the compromised key, (5) Post-incident: determine compromise vector and implement preventive controls',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Tiered custody with multisig cold storage, HSM warm wallet, and limited hot wallet provides defense-in-depth matching risk to each tier\'s exposure.'
            : 'Correct. Multi-chain parallel response, approval revocation, and pre-staged emergency wallets are essential for minimizing loss during key compromise.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Keep all assets in a single multisig cold wallet with 7-of-7 key holders — maximum security through requiring all signers for every transaction, with no hot or warm wallets to reduce attack surface'
            : 'Focus on the chain with the highest value first, then move to the other chains sequentially — prioritizing by value maximizes the funds saved if the attacker is actively draining',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? '7-of-7 creates availability risk — if any single key is lost, all $50M is permanently inaccessible. Also, no hot/warm wallet makes daily operations impossible.'
            : 'Sequential response leaves funds on other chains exposed while you handle the first. The attacker can drain all 3 chains simultaneously — parallel response is essential.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Use a single custodian service for all assets — institutional custodians like Coinbase Custody provide insurance and regulatory compliance, eliminating the need for in-house key management'
            : 'Immediately contact the blockchain foundations to freeze the compromised wallet address — most chains have emergency address freezing capabilities for reported theft',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Single custodian creates concentration risk — if the custodian is compromised (as with FTX), all assets are lost. Diversified custody with in-house capability is essential for large holdings.'
            : 'Most decentralized blockchains (Ethereum, Bitcoin) do NOT have address freezing capabilities. Only centralized stablecoins (USDT, USDC) can freeze specific addresses. You must move funds yourself.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Store private keys in an encrypted database with access controls — modern encryption (AES-256) is sufficient to protect keys, and database storage enables easy backup and recovery'
            : 'Change the compromised wallet\'s password and enable 2FA — this prevents the attacker from further access while you assess the damage and plan the recovery',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Software-stored keys are vulnerable to server compromise, insider threats, and memory extraction attacks. HSMs and hardware wallets provide tamper-resistant key storage that software encryption cannot match.'
            : 'Blockchain wallets don\'t have passwords or 2FA — they\'re controlled by private keys. If the key is compromised, the ONLY response is to move funds to a new wallet with a new key. There is no "password change."'
          },
        ], id),
      };
    },
  },
  {
    stage: 'ciso', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-sec-mev-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 4 : 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'What is MEV (Maximal Extractable Value) and why is it considered both a security risk and an economic reality of blockchain?'
          : cfg.questionDepth === 'operational'
          ? 'Your DeFi users report "sandwich attacks" — their swap transactions are consistently front-run and back-run by MEV bots, resulting in worse execution prices. What technical mitigations do you implement?'
          : 'MEV extraction on your protocol averages $500K/month, with sophisticated searchers capturing value from your users. How do you architect MEV protection into your protocol design while maintaining composability?',
        whyItMatters: 'MEV represents a $600M+ annual extraction from DeFi users — understanding and mitigating it is essential for protocol security.',
        interviewerTip: 'Tests understanding of blockchain transaction ordering, mempool dynamics, and economic security.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'MEV is the profit validators/miners can extract by reordering, inserting, or censoring transactions in a block. It\'s a security risk because it enables front-running and sandwich attacks on users, but it\'s an economic reality because it incentivizes network security through additional validator revenue'
            : cfg.questionDepth === 'operational'
            ? 'Multi-layered mitigation: (1) Integrate with Flashbots Protect / MEV Blocker to route transactions through private mempools, (2) Implement slippage protection with dynamic max-slippage defaults, (3) Use commit-reveal schemes for large trades, (4) Add on-chain sandwich detection that refunds affected users from protocol treasury'
            : 'Protocol-level MEV protection architecture: (1) Batch auction mechanism (like CowSwap) that eliminates ordering-based MEV, (2) Encrypted mempool via threshold encryption for order privacy, (3) MEV redistribution — capture MEV at the protocol level and return it to users or LPs, (4) Fair ordering service integration for deterministic transaction sequencing',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. MEV is the dual-edged economic reality of blockchains — harmful to users through front-running but beneficial to network security through validator incentives.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Defense-in-depth: private mempools prevent observation, slippage limits cap extraction, commit-reveal hides intent, and on-chain detection provides retroactive protection.'
            : 'Correct. Protocol-level solutions (batch auctions, encrypted mempools, MEV redistribution) address MEV at the root rather than treating symptoms.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'MEV is a bug in blockchain consensus that will be fixed in future protocol upgrades — once Ethereum fully transitions to Proof-of-Stake, MEV will be eliminated through fair transaction ordering'
            : cfg.questionDepth === 'operational'
            ? 'Set the default slippage to 0.01% for all users — extremely tight slippage will cause sandwich attacks to fail because there\'s no profit margin for the attacker'
            : 'Ban all MEV searchers from interacting with the protocol through address blacklisting — this eliminates MEV extraction by blocking known bot addresses',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'MEV exists in PoS just as in PoW — validators in PoS can still reorder transactions. Ethereum\'s PoS transition did not eliminate MEV; proposer-builder separation (PBS) manages it, not eliminates it.'
            : cfg.questionDepth === 'operational'
            ? '0.01% slippage causes most legitimate transactions to fail during normal volatility. Users will increase slippage to get their transactions through, re-exposing them to MEV. Slippage should be dynamic, not excessively restrictive.'
            : 'Address blacklisting is trivially bypassed — MEV bots deploy new contracts for each transaction bundle. Blacklisting addresses is whack-a-mole that doesn\'t address the structural MEV problem.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'MEV only affects users who make mistakes like setting high slippage — educated users who set proper parameters are immune to MEV extraction'
            : cfg.questionDepth === 'operational'
            ? 'Move to a private blockchain where transaction ordering is deterministic — this eliminates MEV entirely since there\'s no mempool for bots to observe'
            : 'Accept MEV as a cost of doing business and factor it into protocol fee structures — attempting to eliminate MEV reduces network security incentives and is counterproductive',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Even properly parameterized transactions can be sandwiched within the slippage tolerance. Just-in-time liquidity and sophisticated MEV strategies extract value regardless of user settings.'
            : cfg.questionDepth === 'operational'
            ? 'Moving to a private blockchain abandons DeFi\'s core value proposition (composability, permissionlessness). MEV mitigation techniques on public chains are mature and effective.'
            : 'Accepting $500K/month in user extraction is not sustainable — users will migrate to MEV-protected alternatives. Proactive MEV protection is a competitive advantage.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'MEV is the transaction fee that miners charge for including transactions in a block — it\'s essentially the same as gas fees but calculated differently'
            : cfg.questionDepth === 'operational'
            ? 'Implement a mandatory 30-second delay on all swap transactions — this prevents front-running by making transaction timing unpredictable for MEV bots'
            : 'Fork Flashbots and run a proprietary MEV auction — capture all MEV on your protocol and distribute it as staking rewards, making your token the most attractive yield opportunity',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'MEV is NOT gas fees. Gas fees are paid to validators for computation. MEV is additional profit extracted through transaction ordering manipulation — fundamentally different concepts.'
            : cfg.questionDepth === 'operational'
            ? 'Delays don\'t prevent MEV — they just give searchers more time to construct profitable bundles. MEV bots operate on block-by-block basis, not millisecond timing.'
            : 'Running a proprietary MEV system creates centralization risk and regulatory exposure. Protocol-level MEV redistribution through established frameworks (MEV-Share) is more sustainable.'
          },
        ], id),
      };
    },
  },
];

// ──── BLOCKCHAIN FORENSICS QUESTIONS ────
export const BLOCKCHAIN_FORENSICS_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-forensics-tracing-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'A ransomware victim paid 15 BTC to an attacker wallet. Walk through the basic steps of tracing these funds on the Bitcoin blockchain.'
          : cfg.questionDepth === 'operational'
          ? 'You\'re investigating a $2M crypto fraud. The attacker used a chain of 12 intermediate wallets, 2 cross-chain bridges, and a privacy coin conversion. How do you maintain a forensically sound evidence chain?'
          : 'Law enforcement asks your team to develop a crypto investigation capability. What tools, processes, and team competencies do you recommend?',
        whyItMatters: 'Blockchain forensics is critical for ransomware response, fraud investigation, and regulatory compliance.',
        interviewerTip: 'Tests practical chain analysis methodology and evidence handling.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Start with the payment transaction hash, use a block explorer to identify the receiving address, then trace subsequent transactions forward through the UTXO graph — document each hop with timestamps, amounts, and addresses. Flag addresses associated with known exchanges where KYC data may enable identification'
            : cfg.questionDepth === 'operational'
            ? 'Document each hop with blockchain-verified evidence: (1) Transaction hashes with block confirmations, (2) Timestamp correlation across chains, (3) Bridge transaction matching (source chain deposit → destination chain mint), (4) For privacy coin conversion — capture the conversion transaction on the exchange and request KYC data via legal process. Maintain cryptographic proof of each link in the chain'
            : 'Build capability across 3 pillars: (1) Tools — Chainalysis Reactor for tracing, Arkham for intelligence, custom OSINT scripts for address clustering, (2) Processes — standardized investigation playbooks, evidence handling procedures aligned with digital forensics standards (ISO 27037), chain-of-custody documentation, (3) Team — hire analysts with both traditional forensics background AND blockchain technical knowledge, with ongoing training on new chains and privacy technologies',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Systematic forward-tracing through the UTXO graph with documentation at each hop, targeting exchange addresses for identification, is the standard approach.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Cross-chain evidence requires cryptographic linkage at each bridge hop, and privacy coin conversions require exchange-side legal process for KYC data.'
            : 'Correct. Capability building requires tools, standardized processes, and hybrid-skilled personnel — all three pillars are essential.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Contact Bitcoin developers to reverse the transaction — blockchain transactions can be reversed by consensus if reported as fraudulent within 24 hours'
            : cfg.questionDepth === 'operational'
            ? 'Focus investigation only on the initial and final wallets — intermediate hops are irrelevant since the legal case only needs to prove origin and destination'
            : 'Purchase a single enterprise blockchain analytics license — the tool handles all investigation needs automatically, requiring minimal analyst training or process development',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Bitcoin transactions are irreversible by design. There is no mechanism to reverse confirmed transactions, regardless of circumstances.'
            : cfg.questionDepth === 'operational'
            ? 'Every intermediate hop provides attribution evidence and may connect to other investigations. Prosecutors often need the complete transaction trail to prove knowledge and intent.'
            : 'Tools are necessary but insufficient — automated analysis can\'t replace analyst judgment for complex investigations. Process and training are equally critical.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'File a report with the Bitcoin network administrators who can freeze the attacker\'s wallet and return funds to the victim, similar to how banks handle fraud'
            : cfg.questionDepth === 'operational'
            ? 'The investigation is effectively impossible once privacy coins are involved — Monero\'s ring signatures provide perfect anonymity, so close the cross-chain portion of the investigation and focus on other evidence'
            : 'Outsource all crypto investigations to specialized firms — building in-house capability is too expensive and the technology changes too quickly to maintain internal expertise',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Bitcoin has no network administrators and no freeze mechanism. It\'s a decentralized network without centralized control.'
            : cfg.questionDepth === 'operational'
            ? 'Privacy coins provide strong privacy but are not perfectly anonymous. Exchange conversion points, timing analysis, and amount correlation can still provide leads. Never assume impossibility.'
            : 'Full outsourcing means slow response times during active incidents. Hybrid model with in-house triage capability and specialist firm escalation is more effective.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Use the Bitcoin blockchain\'s built-in KYC features to identify the wallet owner — every Bitcoin address is registered to an identity during wallet creation'
            : cfg.questionDepth === 'operational'
            ? 'Submit the entire transaction trace to Chainalysis and wait for their automated report — manual analysis is unnecessary when commercial tools can generate complete investigation reports'
            : 'Focus exclusively on Ethereum investigation capability — 90% of crypto crime occurs on Ethereum, so building capability for other chains is not cost-effective',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Bitcoin addresses are not tied to identities — anyone can generate unlimited addresses without identification. Wallet creation requires no KYC.'
            : cfg.questionDepth === 'operational'
            ? 'Automated tools provide starting points but can\'t replace analyst judgment for complex multi-chain investigations with bridge hops and privacy conversions. Manual analysis and tool-assisted analysis are complementary.'
            : 'Bitcoin ransomware payments, Tron-based USDT fraud, and cross-chain exploits are significant. Multi-chain capability is essential for comprehensive investigations.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-forensics-aml-${level}`;
      return {
        id, category: 'compliance', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'What is the FATF Travel Rule and how does it apply to cryptocurrency transactions?'
          : cfg.questionDepth === 'operational'
          ? 'Your crypto exchange receives a large deposit from a wallet flagged as "high risk" by Chainalysis. The funds appear to be 2 hops from a sanctioned address. What is your compliance procedure?'
          : 'Regulators are introducing stricter AML requirements for DeFi protocols. How do you design a compliance program that satisfies regulators while preserving user privacy where legally possible?',
        whyItMatters: 'AML/KYC compliance is the bridge between blockchain\'s pseudonymous nature and regulatory requirements.',
        interviewerTip: 'Tests understanding of crypto-specific compliance requirements and regulatory frameworks.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'The FATF Travel Rule requires Virtual Asset Service Providers (VASPs) to share originator and beneficiary information for transactions above $1,000/€1,000 — similar to traditional wire transfer requirements. VASPs must collect and transmit sender/receiver name, account number, and address information'
            : cfg.questionDepth === 'operational'
            ? 'Compliance procedure: (1) Freeze the deposit pending review, (2) Run enhanced due diligence — full transaction trace, source of funds analysis, (3) File a Suspicious Activity Report (SAR) with FinCEN/local FIU, (4) Assess sanctions exposure — 2 hops from a sanctioned address requires senior compliance review, (5) Decision: if funds are directly derived from sanctioned activity, reject and report; if exposure is indirect, document risk assessment and apply enhanced monitoring'
            : 'Tiered compliance architecture: (1) On-chain identity layer using verifiable credentials — zero-knowledge proofs for age/jurisdiction verification without exposing PII, (2) Risk-based transaction monitoring with Chainalysis/Elliptic integration, (3) Regulatory reporting pipeline with automated SAR generation, (4) Privacy-preserving KYC — collect minimum required data per jurisdiction, encrypt at rest, auto-delete after retention period',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. The Travel Rule extends traditional banking wire transfer information requirements to crypto VASPs, with the $1,000 threshold for information sharing.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Freeze → EDD → SAR → sanctions assessment → decision. The 2-hop proximity to sanctions requires careful analysis — not automatic rejection, but elevated review.'
            : 'Correct. Zero-knowledge proofs enable regulatory compliance while maximizing privacy — verify jurisdiction and age without exposing underlying data.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'The Travel Rule requires all cryptocurrency transactions to be reported to government authorities in real-time, regardless of amount — every on-chain transfer triggers a compliance notification'
            : cfg.questionDepth === 'operational'
            ? 'Return the funds immediately to the sending address — this removes your exchange from the transaction chain and eliminates any compliance liability'
            : 'Implement full KYC for every interaction — every wallet connecting to the protocol must complete identity verification before any transaction, ensuring 100% compliance',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'The Travel Rule has threshold requirements ($1,000+) and applies to VASP-to-VASP transfers, not all on-chain transactions. Person-to-person transfers are not currently covered.'
            : cfg.questionDepth === 'operational'
            ? 'Returning funds to a potentially sanctioned address could itself be a sanctions violation — you\'re facilitating a transaction with a flagged entity. Freeze and investigate first.'
            : 'Full KYC for every DeFi interaction eliminates the user experience advantage of DeFi and creates massive data liability. Risk-based approaches satisfy regulators while maintaining usability.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'The Travel Rule only applies to centralized exchanges — DeFi protocols, personal wallets, and peer-to-peer transactions are permanently exempt from all Travel Rule requirements'
            : cfg.questionDepth === 'operational'
            ? 'Process the deposit normally since the flag is only 2 hops away, not a direct connection — indirect exposure doesn\'t trigger compliance obligations unless funds are directly from a sanctioned address'
            : 'Argue to regulators that DeFi is inherently unable to comply with AML requirements due to decentralization — seek blanket exemptions rather than attempting compliance',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'FATF is actively expanding Travel Rule scope to include DeFi protocols. The current exemption is temporary and narrowing — many jurisdictions are already applying Travel Rule to DeFi.'
            : cfg.questionDepth === 'operational'
            ? '2-hop proximity to sanctioned addresses absolutely triggers compliance obligations — risk-based AML programs must assess indirect exposure. OFAC has specifically stated that knowledge of indirect sanctions exposure creates compliance requirements.'
            : 'Requesting blanket exemptions is not a viable strategy — regulators are moving toward inclusion, not exemption. Proactive compliance programs build regulatory goodwill and competitive advantage.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'The Travel Rule requires cryptocurrency miners to verify the identity of all transaction participants before confirming blocks — non-compliant transactions are rejected at the consensus level'
            : cfg.questionDepth === 'operational'
            ? 'Contact Chainalysis to have the "high risk" flag removed — risk flags are often false positives and shouldn\'t delay legitimate customer transactions'
            : 'Move protocol operations to a jurisdiction with no AML requirements — regulatory arbitrage eliminates compliance costs and complexity while maintaining full protocol functionality',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Miners/validators do not perform identity verification — the Travel Rule applies to VASPs (exchanges, custodians), not to the consensus layer.'
            : cfg.questionDepth === 'operational'
            ? 'You cannot unilaterally request flag removal — risk flags are based on on-chain evidence. Even if the flag were a false positive, the compliance procedure (freeze, EDD, SAR) must be followed before disposition.'
            : 'Regulatory arbitrage is increasingly ineffective as international coordination (FATF, EU MiCA) creates global standards. Jurisdictions without AML face FATF greylist, limiting banking access.'
          },
        ], id),
      };
    },
  },
];

// ──── BLOCKCHAIN NETWORK SECURITY QUESTIONS ────
export const BLOCKCHAIN_NETWORK_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-net-eclipse-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? 'What is an eclipse attack on a blockchain node, and how does it differ from a 51% attack?'
          : cfg.questionDepth === 'operational'
          ? 'Your blockchain node monitoring detects that one of your Ethereum validator nodes has its peer connections dominated by IPs from a single /16 subnet. What is your assessment and response?'
          : 'Design a node infrastructure security architecture for an enterprise operating 50+ blockchain nodes across 5 different chains.',
        whyItMatters: 'Eclipse attacks isolate nodes from the honest network, enabling targeted double-spends and selfish mining without majority hashrate.',
        interviewerTip: 'Tests understanding of P2P network layer security and node operations.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'An eclipse attack isolates a specific node by monopolizing its peer connections with attacker-controlled nodes, feeding it a false view of the blockchain. Unlike 51% attacks which require majority hashrate to attack the entire network, eclipse attacks target individual nodes with minimal resources'
            : cfg.questionDepth === 'operational'
            ? 'Likely eclipse attack in progress — single subnet domination indicates coordinated peer manipulation. Response: (1) Immediately add trusted peers manually (static nodes), (2) Drop connections from the suspicious subnet, (3) Verify chain state against multiple independent sources, (4) Implement IP diversity requirements in peer selection, (5) Investigate if the node accepted any invalid blocks during the isolation period'
            : 'Multi-layer architecture: (1) Diverse peer connections with geographic and AS-number diversity requirements, (2) Sentry node pattern — validator nodes connect only through non-validator relay nodes, (3) Cross-chain state verification through independent RPC endpoints, (4) Automated anomaly detection on peer metrics (peer count, subnet diversity, block propagation delay), (5) Private peering agreements with other validators for guaranteed honest connections',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Eclipse attacks are node-level (isolating one target) vs 51% attacks being network-level (attacking the entire chain). Eclipse attacks are resource-efficient but scope-limited.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. Subnet concentration is a classic eclipse indicator. Adding trusted static peers, dropping suspicious connections, and verifying chain state are the correct immediate responses.'
            : 'Correct. Sentry node pattern, peer diversity requirements, cross-chain verification, and private peering provide defense-in-depth for enterprise node infrastructure.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'An eclipse attack and a 51% attack are the same thing — both require controlling the majority of the network to manipulate blockchain state'
            : cfg.questionDepth === 'operational'
            ? 'This is normal network behavior — Ethereum nodes naturally cluster connections by subnet for latency optimization. No action needed unless the node stops receiving new blocks'
            : 'Run all 50+ nodes behind a single load balancer with unified peer management — centralized control enables consistent security policy enforcement across all nodes',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'They are fundamentally different: eclipse attacks target individual nodes with minimal resources, while 51% attacks require majority network hashrate/stake.'
            : cfg.questionDepth === 'operational'
            ? 'Peer concentration from a single /16 is NOT normal and is a strong indicator of eclipse attack. Ethereum\'s peer selection is designed for diversity — concentration signals manipulation.'
            : 'Single load balancer creates a single point of failure and makes all nodes vulnerable to the same attack. Distributed, independent peer management is essential.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Eclipse attacks only work on Proof-of-Work blockchains — Proof-of-Stake chains are immune because validators are selected randomly, not by network connections'
            : cfg.questionDepth === 'operational'
            ? 'Restart the node to reset all peer connections — the new random peer selection will diversify connections naturally, resolving the concentration issue'
            : 'Use cloud provider managed blockchain nodes exclusively — AWS Managed Blockchain and similar services handle all P2P security automatically, eliminating the need for node-level security architecture',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Eclipse attacks affect PoS validators too — an eclipsed validator can be fed false chain state, causing it to attest to invalid blocks, resulting in slashing penalties.'
            : cfg.questionDepth === 'operational'
            ? 'Simply restarting allows the attacker to re-eclipse the node if the attack vector isn\'t addressed. You need permanent fixes: static trusted peers, IP diversity enforcement, and subnet blacklisting.'
            : 'Managed blockchain services don\'t support all chains, limit customization, and create vendor lock-in. Enterprise operations across 5 chains requires hybrid infrastructure with custom security controls.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Eclipse attacks allow attackers to read encrypted data on the blockchain by intercepting all network traffic between a node and the rest of the network'
            : cfg.questionDepth === 'operational'
            ? 'Enable the node\'s built-in DDoS protection — peer concentration from one subnet is a DDoS attack, and the node\'s rate limiting will automatically resolve the connection imbalance'
            : 'Air-gap all validator nodes from the internet and use sneakernet for block data — physical isolation provides the ultimate security against all network-level attacks',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Eclipse attacks don\'t decrypt data — blockchain data is public. The attack feeds the node a false view of the chain state, enabling double-spends against that specific node.'
            : cfg.questionDepth === 'operational'
            ? 'Peer concentration is not DDoS — it\'s a targeted topology attack. DDoS protection won\'t address the peer selection manipulation that enables eclipse attacks.'
            : 'Air-gapping makes real-time block validation impossible — validators must be online to propose and attest blocks within seconds. Physical isolation is incompatible with blockchain operations.'
          },
        ], id),
      };
    },
  },
];

// ──── BLOCKCHAIN SOC ANALYST QUESTIONS ────
export const BLOCKCHAIN_SOC_QUESTIONS: RoleQuestionTemplate[] = [
  {
    stage: 'initial_panel', depthLevels: ['surface', 'operational', 'strategic'],
    generate: (state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-soc-monitoring-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], cfg.questionDepth === 'surface' ? 3 : 7),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'surface'
          ? `Your Web3 SOC monitors a DeFi lending protocol. A Forta alert fires: "Large flash loan detected — $50M borrowed in single transaction." How do you triage this alert?`
          : cfg.questionDepth === 'operational'
          ? `Your on-chain monitoring detects: (1) Unusual governance proposal submitted, (2) Large token purchase 1 block before the proposal, (3) The proposal changes the protocol\'s treasury multisig. With ${state.incidents.length} other alerts in queue, how do you prioritize and investigate?`
          : 'Design the alert taxonomy and runbook library for a Web3 SOC that monitors 15 DeFi protocols with combined TVL of $2B.',
        whyItMatters: 'Web3 SOC operations require understanding both traditional SOC methodology and blockchain-specific threat patterns.',
        interviewerTip: 'Tests ability to apply SOC triage methodology to Web3-specific threats.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'surface'
            ? 'Triage as P2 — flash loans are not inherently malicious but are the primary tool for DeFi exploits. Check: (1) Did the loan interact with the protocol\'s core contracts?, (2) Was the loan repaid within the transaction?, (3) Did any protocol state change abnormally? If the loan was used for arbitrage and repaid cleanly, downgrade to P4 informational'
            : cfg.questionDepth === 'operational'
            ? 'Escalate immediately as P1 governance attack — the pattern (token accumulation → governance proposal → treasury change) matches known governance takeover attacks. Investigation: (1) Check if the token purchase gave voting majority, (2) Verify the proposal\'s multisig change removes existing signers, (3) Alert protocol team to emergency veto, (4) All other alerts can wait — governance attacks have time-critical voting windows'
            : 'Taxonomy: 5 tiers — (1) Critical: TVL drain, governance takeover, oracle manipulation, (2) High: large flash loans, unusual admin actions, bridge anomalies, (3) Medium: whale movements, unusual token approvals, new contract deployments, (4) Low: gas price anomalies, failed transactions on monitored contracts, (5) Informational: routine governance, normal arbitrage. Each tier has SLA (Critical: 5min, High: 15min, Medium: 1hr, Low: 4hr). Runbooks include chain-specific response procedures, emergency contact trees for protocol teams, and pre-approved pause authority for Critical alerts',
            isCorrect: true, explanation: cfg.questionDepth === 'surface'
            ? 'Correct. Flash loans require context-aware triage — most are legitimate arbitrage, but the investigation checks ensure exploits are caught while reducing false positive fatigue.'
            : cfg.questionDepth === 'operational'
            ? 'Correct. The temporal correlation (buy → propose → treasury change) is a classic governance attack pattern. P1 escalation with time-critical response is essential.'
            : 'Correct. Comprehensive taxonomy with SLA tiers, chain-specific runbooks, and pre-approved pause authority enables structured Web3 SOC operations at scale.'
          },
          { id: 'b', label: cfg.questionDepth === 'surface'
            ? 'Immediately block the flash loan contract address and alert all protocol users — any flash loan of $50M+ is certain to be an attack and requires maximum response'
            : cfg.questionDepth === 'operational'
            ? 'Queue the governance alert alongside other alerts and process in order — governance proposals have voting periods of days, so there\'s no urgency for immediate investigation'
            : 'Use traditional SOC alert categories (malware, phishing, unauthorized access) and map blockchain events into them — this leverages existing SOC expertise without creating new taxonomy',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Flash loans are mostly legitimate (arbitrage, liquidation, refinancing). Blocking all $50M+ flash loans would disrupt normal DeFi operations and isn\'t possible in decentralized protocols.'
            : cfg.questionDepth === 'operational'
            ? 'Governance voting periods create false sense of safety — attackers can execute flash-loan governance attacks within a single block if the protocol doesn\'t have timelock protection. Treat as time-critical.'
            : 'Traditional categories don\'t map to blockchain threats — there\'s no equivalent of "reentrancy," "oracle manipulation," or "MEV extraction" in traditional SOC taxonomy. Web3-native categories are essential.'
          },
          { id: 'c', label: cfg.questionDepth === 'surface'
            ? 'Ignore the alert — flash loans always repay within the same transaction, so no funds can be stolen. Flash loan alerts are always false positives in DeFi monitoring'
            : cfg.questionDepth === 'operational'
            ? 'Wait for the governance vote to complete before investigating — if the proposal passes, it was community-approved and legitimate. Only investigate if it fails, which would indicate manipulation'
            : 'Monitor only the protocol\'s primary smart contract — all attacks will be visible through the main contract\'s event logs, so monitoring auxiliary contracts, bridges, and oracles is unnecessary overhead',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Flash loans DO enable attacks — the profit comes from market manipulation, oracle exploitation, or reentrancy DURING the flash loan transaction, not from keeping the loan.'
            : cfg.questionDepth === 'operational'
            ? 'A passed governance vote from manipulated voting power is NOT legitimate. Waiting for the vote means the attacker has already executed their plan if it passes.'
            : 'Many DeFi exploits target auxiliary contracts (oracles, bridges, helper contracts) rather than the main contract. Comprehensive monitoring across the entire protocol surface is essential.'
          },
          { id: 'd', label: cfg.questionDepth === 'surface'
            ? 'Route the alert to the traditional SOC team — they can investigate using standard SIEM log analysis without needing blockchain-specific knowledge'
            : cfg.questionDepth === 'operational'
            ? 'Contact the token buyer directly via the wallet address\'s ENS name or known identity — if they\'re a known DAO participant, the activity is likely legitimate governance participation'
            : 'Hire a single blockchain analyst and give them responsibility for all 15 protocols — one specialized analyst is more effective than a team of generalists',
            isCorrect: false, explanation: cfg.questionDepth === 'surface'
            ? 'Flash loan investigation requires blockchain-specific skills — traditional SIEM analysts can\'t analyze smart contract interactions, transaction traces, or on-chain state changes.'
            : cfg.questionDepth === 'operational'
            ? 'Relying on attacker identity for triage is unreliable — wallets can be anonymous, and legitimate participants can still conduct attacks. The pattern analysis, not the identity, should drive the response.'
            : 'One analyst for 15 protocols with $2B TVL creates a single point of failure and can\'t provide 24/7 coverage. A team with cross-training and tiered response is essential.'
          },
        ], id),
      };
    },
  },
  {
    stage: 'team_leader', depthLevels: ['operational', 'strategic'],
    generate: (_state, level) => {
      const cfg = getExperienceConfig(level);
      const id = `bc-soc-ir-${level}`;
      return {
        id, category: 'technical', difficulty: Math.min(cfg.difficultyRange[1], 8),
        timeLimit: Math.round(90 * cfg.timeMultiplier), domain: 'enterprise',
        question: cfg.questionDepth === 'operational'
          ? 'Your Web3 SOC detects a live exploit — $3M has been drained from a lending pool in the last 2 minutes and the attack is ongoing. The attacker is using flash loans to drain the pool in batches. What is your minute-by-minute incident response?'
          : 'After a $10M DeFi exploit on your protocol, the community demands a post-mortem. How do you structure the incident response review to satisfy technical, regulatory, and community stakeholders?',
        whyItMatters: 'DeFi incident response operates on seconds, not hours — the difference between a $3M loss and a $30M loss is response speed.',
        interviewerTip: 'Tests real-time Web3 incident response under extreme time pressure.',
        options: shuffle([
          { id: 'a', label: cfg.questionDepth === 'operational'
            ? 'Minute 0-1: Execute emergency pause on affected contracts (pre-authorized key). Minute 1-3: Verify pause is effective across all chains. Minute 3-5: Identify exploit vector from transaction traces. Minute 5-10: Coordinate with bridge operators to flag attacker addresses. Minute 10-15: Deploy monitoring for attacker wallet movements. Minute 15+: Begin root cause analysis and prepare community communication. Key principle: PAUSE FIRST, investigate second — every minute of delay is more funds drained'
            : 'Three-stakeholder post-mortem: (1) Technical — full timeline, exploit vector, root cause, detection-to-containment metrics, what failed in monitoring/testing, specific code fixes with audit evidence, (2) Regulatory — notification to relevant authorities per MiCA/local requirements, AML screening of attacker addresses, insurance claim documentation, (3) Community — public post-mortem within 72 hours, transparent timeline, remediation plan with auditor sign-off, compensation plan for affected users, governance proposal for protocol changes. Each stakeholder gets a tailored report, but all share the same underlying facts',
            isCorrect: true, explanation: cfg.questionDepth === 'operational'
            ? 'Correct. The PAUSE-FIRST principle is critical — containment before investigation. Pre-authorized pause keys enable sub-minute response that can save millions.'
            : 'Correct. Three-audience post-mortem with tailored communication but consistent facts satisfies all stakeholders while maintaining transparency.'
          },
          { id: 'b', label: cfg.questionDepth === 'operational'
            ? 'Minute 0-5: Analyze the exploit transaction to understand the attack vector. Minute 5-10: Develop and test a fix. Minute 10-15: Deploy the fix to production. Minute 15+: Resume normal operations. Key principle: FIX the vulnerability, don\'t just pause — pausing stops legitimate users too'
            : 'Publish a brief tweet thread within 24 hours covering the key facts — the community values speed over depth, and a lengthy post-mortem would highlight failures that damage trust',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Spending 5 minutes analyzing while the attacker continues draining funds is unacceptable. During a $3M drain at the rate described, 5 minutes of analysis costs another $7.5M. PAUSE immediately, then analyze.'
            : 'A tweet thread is insufficient for a $10M incident. Regulators require formal reporting, affected users need compensation details, and the security community needs technical depth. Brief communications signal a lack of seriousness.'
          },
          { id: 'c', label: cfg.questionDepth === 'operational'
            ? 'Immediately try to front-run the attacker\'s next batch by submitting a higher-gas transaction that drains remaining funds to a safe address — white hat racing is faster than pausing and saves more funds'
            : 'Delay the post-mortem until the code is fully fixed, audited, and redeployed — publishing details before the fix could enable copycat attacks on similar protocols',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'White hat racing is risky — if your rescue transaction fails, you\'ve wasted time and gas. If the attacker detects your attempt, they may accelerate. Emergency pause is more reliable and doesn\'t risk fund loss.'
            : 'Delaying post-mortem undermines community trust and may violate regulatory reporting timelines. The post-mortem can discuss the vulnerability class without providing exploit code, balancing transparency with security.'
          },
          { id: 'd', label: cfg.questionDepth === 'operational'
            ? 'Contact the attacker via on-chain message (sending a transaction with message data to their address) offering a 10% bug bounty if they return 90% — negotiation during an active exploit is the industry standard'
            : 'Hire an external PR firm to manage all communications — let them craft the narrative to minimize reputational damage while the technical team focuses on fixing the code',
            isCorrect: false, explanation: cfg.questionDepth === 'operational'
            ? 'Negotiation may work post-exploit but should NEVER replace containment during an active attack. While you\'re composing an on-chain message, the attacker is draining more funds.'
            : 'PR firms lack the technical depth for DeFi post-mortems. The crypto community quickly identifies inauthentic communication. Technical transparency from the team itself builds more trust than polished PR messaging.'
          },
        ], id),
      };
    },
  },
];

// Export map for integration with roleSpecificQuestions
export const BLOCKCHAIN_ROLE_QUESTION_MAP: Record<string, RoleQuestionTemplate[]> = {
  'blockchain-security': BLOCKCHAIN_SECURITY_QUESTIONS,
  'blockchain-forensics': BLOCKCHAIN_FORENSICS_QUESTIONS,
  'blockchain-network': BLOCKCHAIN_NETWORK_QUESTIONS,
  'blockchain-soc': BLOCKCHAIN_SOC_QUESTIONS,
};
