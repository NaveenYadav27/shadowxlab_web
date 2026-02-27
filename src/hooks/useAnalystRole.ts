// useAnalystRole - Fetches the admin-assigned SOC analyst tier for the current user
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { isRootSuperAdmin } from '@/lib/rootAccess';

export type AnalystTier = 'soc_l1' | 'soc_l2' | 'soc_l3' | 'grc_analyst' | 'threat_hunter' | 'incident_commander';

export const ANALYST_TIER_LABELS: Record<AnalystTier, string> = {
  soc_l1: 'SOC L1 — Triage Analyst',
  soc_l2: 'SOC L2 — Investigation & Containment',
  soc_l3: 'SOC L3 — Advanced Threat Analysis',
  grc_analyst: 'GRC Analyst — Governance & Compliance',
  threat_hunter: 'Threat Hunter — Proactive Detection',
  incident_commander: 'Incident Commander — Response Lead',
};

export const ANALYST_TIER_OPTIONS: { value: AnalystTier; label: string }[] = [
  { value: 'soc_l1', label: 'SOC L1 — Triage' },
  { value: 'soc_l2', label: 'SOC L2 — Investigation' },
  { value: 'soc_l3', label: 'SOC L3 — Advanced' },
  { value: 'grc_analyst', label: 'GRC Analyst' },
  { value: 'threat_hunter', label: 'Threat Hunter' },
  { value: 'incident_commander', label: 'Incident Commander' },
];

// Defines which tools/consoles each tier can see
export const TIER_VISIBLE_TOOLS: Record<AnalystTier, string[]> = {
  soc_l1: ['siem', 'edr', 'ticketing', 'analyst-terminal'],
  soc_l2: ['siem', 'edr', 'firewall', 'ids', 'ticketing', 'soar', 'network-analyzer', 'analyst-terminal', 'vuln-scanner'],
  soc_l3: ['siem', 'edr', 'firewall', 'ids', 'soar', 'network-analyzer', 'ticketing', 'cloud-console', 'idam', 'pam', 'vm-manager', 'analyst-terminal', 'vuln-scanner', 'identity-cloud'],
  grc_analyst: ['grc-dashboard', 'idam', 'ticketing', 'siem', 'governance-resilience', 'vuln-scanner'],
  threat_hunter: ['siem', 'edr', 'network-analyzer', 'ids', 'firewall', 'cloud-console', 'analyst-terminal', 'vuln-scanner'],
  incident_commander: ['siem', 'edr', 'firewall', 'ids', 'soar', 'network-analyzer', 'ticketing', 'cloud-console', 'idam', 'pam', 'vm-manager', 'grc-dashboard', 'cicd', 'analyst-terminal', 'vuln-scanner', 'identity-cloud', 'governance-resilience', 'ids-ips'],
};

// Defines which alert categories each tier sees
export const TIER_ALERT_CATEGORIES: Record<AnalystTier, string[]> = {
  soc_l1: ['malware', 'network'],
  soc_l2: ['malware', 'network', 'identity'],
  soc_l3: ['malware', 'network', 'identity', 'cloud'],
  grc_analyst: ['cloud', 'identity'],
  threat_hunter: ['malware', 'network', 'identity', 'cloud'],
  incident_commander: ['malware', 'network', 'identity', 'cloud'],
};

// Defines which actions are restricted per tier
export const TIER_RESTRICTED_ACTIONS: Record<AnalystTier, string[]> = {
  soc_l1: ['Isolate Host', 'Block IP', 'Modify Firewall Rule', 'Disable User Account', 'Trigger SOAR Playbook'],
  soc_l2: ['Modify Firewall Rule', 'Disable User Account'],
  soc_l3: [],
  grc_analyst: ['Isolate Host', 'Block IP', 'Trigger SOAR Playbook', 'Modify Firewall Rule'],
  threat_hunter: ['Disable User Account', 'Modify Firewall Rule'],
  incident_commander: [],
};

interface UseAnalystRoleReturn {
  tier: AnalystTier | null;
  tierLabel: string;
  loading: boolean;
  canSeeTool: (toolId: string) => boolean;
  canSeeAlertCategory: (category: string) => boolean;
  isActionRestricted: (action: string) => boolean;
  refetch: () => Promise<void>;
}

export const useAnalystRole = (): UseAnalystRoleReturn => {
  const { user, isAdmin } = useAuth();
  const [tier, setTier] = useState<AnalystTier | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRole = useCallback(async () => {
    if (!user?.id) { setLoading(false); return; }

    // Root super-admins and admins get full access (incident_commander equivalent)
    if (isAdmin || isRootSuperAdmin(user.email)) {
      setTier('incident_commander');
      setLoading(false);
      return;
    }

    const { data } = await supabase
      .from('analyst_role_assignments')
      .select('analyst_tier')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .maybeSingle();

    setTier((data?.analyst_tier as AnalystTier) || null);
    setLoading(false);
  }, [user?.id, isAdmin]);

  useEffect(() => { fetchRole(); }, [fetchRole]);

  const canSeeTool = useCallback((toolId: string) => {
    if (!tier) return true; // No assignment = show all (backward compatible)
    // L3 and above = full access, no restrictions
    const fullAccessTiers: AnalystTier[] = ['soc_l3', 'threat_hunter', 'incident_commander'];
    if (fullAccessTiers.includes(tier)) return true;
    return TIER_VISIBLE_TOOLS[tier]?.includes(toolId) ?? false;
  }, [tier]);

  const canSeeAlertCategory = useCallback((category: string) => {
    if (!tier) return true;
    const fullAccessTiers: AnalystTier[] = ['soc_l3', 'threat_hunter', 'incident_commander'];
    if (fullAccessTiers.includes(tier)) return true;
    return TIER_ALERT_CATEGORIES[tier]?.includes(category) ?? false;
  }, [tier]);

  const isActionRestricted = useCallback((action: string) => {
    if (!tier) return false;
    const fullAccessTiers: AnalystTier[] = ['soc_l3', 'threat_hunter', 'incident_commander'];
    if (fullAccessTiers.includes(tier)) return false;
    return TIER_RESTRICTED_ACTIONS[tier]?.includes(action) ?? false;
  }, [tier]);

  return {
    tier,
    tierLabel: tier ? ANALYST_TIER_LABELS[tier] : 'Not Assigned',
    loading,
    canSeeTool,
    canSeeAlertCategory,
    isActionRestricted,
    refetch: fetchRole,
  };
};

// Admin helper: assign analyst tier to a user
export const assignAnalystTier = async (
  userId: string,
  tier: AnalystTier,
  assignedBy: string,
  notes?: string
) => {
  const { error } = await supabase
    .from('analyst_role_assignments')
    .upsert({
      user_id: userId,
      analyst_tier: tier,
      assigned_by: assignedBy,
      notes: notes || null,
      is_active: true,
    }, { onConflict: 'user_id' });
  return { error };
};

export const removeAnalystTier = async (userId: string) => {
  const { error } = await supabase
    .from('analyst_role_assignments')
    .update({ is_active: false })
    .eq('user_id', userId);
  return { error };
};
