// SHADOWXLAB - Role Select View
// Grid of enterprise roles with descriptions, departments, and blind spots

import React, { useState } from 'react';
import { useEnterprise } from '../EnterpriseContext';
import { ROLE_VISIBILITY, EnterpriseRole, RoleVisibility } from '../types';
import { cn } from '@/lib/utils';
import {
  Shield, Users, Headset, DollarSign, Key, Cloud,
  FileCheck, Briefcase, Eye, Server, UserCheck,
  Radio, Bug, Search, Monitor, Crown, AlertTriangle
} from 'lucide-react';

interface RoleCard {
  role: EnterpriseRole;
  label: string;
  department: string;
  departmentCategory: string;
  icon: typeof Shield;
  description: string;
  blindSpots: string[];
}

const ROLE_CARDS: RoleCard[] = [
  { role: 'security_guard', label: 'Security Guard', department: 'Physical Security', departmentCategory: 'Physical Security', icon: Eye, description: 'Front-line physical security. First to notice unauthorized access, tailgating, or suspicious behavior.', blindSpots: ['Cannot see digital threats', 'No access to IT systems'] },
  { role: 'service_desk', label: 'IT Service Desk', department: 'IT Operations', departmentCategory: 'IT Operations', icon: Headset, description: 'Central nervous system. All incidents, requests, and changes flow here. First responders.', blindSpots: ['Alert fatigue', 'Script-following bias'] },
  { role: 'soc_analyst_l1', label: 'SOC Analyst', department: 'Security Operations', departmentCategory: 'Security Operations', icon: Monitor, description: 'Monitors security events, investigates alerts, and responds to incidents 24/7.', blindSpots: ['Alert fatigue', 'False positive bias'] },
  { role: 'hr_manager', label: 'HR & Payroll', department: 'Human Resources', departmentCategory: 'Human Resources', icon: Users, description: 'Manages employee lifecycle, payroll, and sensitive PII. High-value target for attackers.', blindSpots: ['Handles sensitive data casually', 'Trusts internal emails'] },
  { role: 'finance_controller', label: 'Finance (AP/AR/Audit)', department: 'Finance', departmentCategory: 'Finance', icon: DollarSign, description: 'Manages payments, receivables, treasury, and audit. Primary target for BEC and invoice fraud.', blindSpots: ['Pressure to process fast', 'Trust in email instructions'] },
  { role: 'devops_engineer', label: 'DevOps & DevSecOps', department: 'Engineering', departmentCategory: 'Engineering', icon: Cloud, description: 'Manages CI/CD pipelines, containers, and infrastructure as code. Security integration point.', blindSpots: ['Speed over security', 'Secrets in code'] },
  { role: 'cloud_admin', label: 'Cloud Engineer', department: 'Cloud', departmentCategory: 'Cloud', icon: Server, description: 'Manages cloud infrastructure, IAM, and services across AWS/Azure/GCP.', blindSpots: ['Misconfigurations', 'Overpermissive IAM'] },
  { role: 'iam_admin', label: 'System & Network Admin', department: 'IT Operations', departmentCategory: 'IT Operations', icon: Key, description: 'Manages infrastructure, servers, networks. Privileged access to critical systems.', blindSpots: ['Overprivileged access', 'Configuration drift'] },
  { role: 'noc_engineer', label: 'Reception & Admin', department: 'Administration', departmentCategory: 'Administration', icon: UserCheck, description: 'Manages visitors, deliveries, and front-desk operations. Often targeted by social engineering.', blindSpots: ['Trusts authority figures', 'No security training'] },
  { role: 'grc_officer', label: 'GRC / Risk / Legal', department: 'Governance', departmentCategory: 'Governance', icon: FileCheck, description: 'Manages compliance, risk assessment, legal, and regulatory obligations.', blindSpots: ['Paper compliance vs real security', 'Slow response'] },
  { role: 'ciso', label: 'CISO — Naveen Kumar Yadav Loya', department: 'Leadership', departmentCategory: 'Leadership', icon: Shield, description: 'Chief Information Security Officer. Owns enterprise security strategy, risk posture, compliance, and incident oversight. Reports to CEO and Board.', blindSpots: ['Aggregated data hides operational gaps', 'Budget vs risk trade-offs', 'Security investment vs business velocity'] },
  { role: 'ceo', label: 'CEO — Naveen Kumar Yadav Loya', department: 'Leadership', departmentCategory: 'Leadership', icon: Crown, description: 'Chief Executive Officer. Accountable for enterprise-wide impact, reputation, regulatory response, and stakeholder communication during crises.', blindSpots: ['Technical blind spots', 'Optimism bias', 'Transparency vs damage control'] },
];

const departmentCategories = ['All', 'Physical Security', 'Administration', 'Human Resources', 'Finance', 'Engineering', 'IT Operations', 'Security Operations', 'Cloud', 'Governance', 'Leadership', 'External'];

export const RoleSelectView: React.FC = () => {
  const { activeRole, switchRole } = useEnterprise();
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredRoles = categoryFilter === 'All'
    ? ROLE_CARDS
    : ROLE_CARDS.filter(r => r.departmentCategory === categoryFilter);

  return (
    <div className="p-6 overflow-y-auto h-full">
      <div className="mb-6">
        <h1 className="text-xl font-bold mb-1">Select Your Role</h1>
        <p className="text-sm text-muted-foreground">
          Each role sees different information, has different incentives, and different blind spots.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {departmentCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
              categoryFilter === cat
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30 border border-border/50'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Role cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRoles.map(card => {
          const Icon = card.icon;
          const isActive = activeRole === card.role;
          return (
            <button
              key={card.role}
              onClick={() => switchRole(card.role)}
              className={cn(
                'p-5 rounded-xl border text-left transition-all',
                isActive
                  ? 'border-primary/50 bg-primary/5 ring-1 ring-primary/30'
                  : 'border-border/50 bg-card/50 hover:border-primary/30 hover:bg-secondary/10'
              )}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center',
                  isActive ? 'bg-primary/20 text-primary' : 'bg-secondary/30 text-muted-foreground'
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">{card.label}</h3>
                  <p className="text-[10px] text-muted-foreground">{card.department}</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {card.description}
              </p>

              <div>
                <div className="flex items-center gap-1 mb-1.5">
                  <AlertTriangle className="w-3 h-3 text-amber-400" />
                  <span className="text-[10px] font-bold text-amber-400">Blind Spots:</span>
                </div>
                <ul className="space-y-0.5">
                  {card.blindSpots.map((spot, i) => (
                    <li key={i} className="text-[10px] text-muted-foreground flex items-start gap-1">
                      <span className="mt-1">•</span>
                      {spot}
                    </li>
                  ))}
                </ul>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
