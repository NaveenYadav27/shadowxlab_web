// ============================================================================
// Admin Page Access Manager — Toggle UI for assigning pages per user
// ============================================================================

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { ASSIGNABLE_PAGES, PAGE_CATEGORIES, type PageKey } from '@/hooks/usePageAccess';
import { Shield, CheckCircle2, XCircle } from 'lucide-react';

interface PageAccessManagerProps {
  userId: string;
  adminId: string;
}

export const PageAccessManager = ({ userId, adminId }: PageAccessManagerProps) => {
  const { toast } = useToast();
  const [activePages, setActivePages] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchAssignments = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('page_access_assignments')
      .select('page_key')
      .eq('user_id', userId)
      .eq('is_active', true);
    setActivePages(new Set((data || []).map(d => d.page_key)));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  const togglePage = async (pageKey: string, checked: boolean) => {
    setSaving(true);
    if (checked) {
      const { error } = await supabase
        .from('page_access_assignments')
        .upsert(
          { user_id: userId, page_key: pageKey, assigned_by: adminId, is_active: true },
          { onConflict: 'user_id,page_key' }
        );
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        setActivePages(prev => new Set([...prev, pageKey]));
      }
    } else {
      const { error } = await supabase
        .from('page_access_assignments')
        .update({ is_active: false })
        .eq('user_id', userId)
        .eq('page_key', pageKey);
      if (error) {
        toast({ title: 'Error', description: error.message, variant: 'destructive' });
      } else {
        setActivePages(prev => {
          const next = new Set(prev);
          next.delete(pageKey);
          return next;
        });
      }
    }
    setSaving(false);
  };

  const selectAll = async () => {
    setSaving(true);
    const upserts = ASSIGNABLE_PAGES.map(p => ({
      user_id: userId,
      page_key: p.key,
      assigned_by: adminId,
      is_active: true,
    }));
    const { error } = await supabase
      .from('page_access_assignments')
      .upsert(upserts, { onConflict: 'user_id,page_key' });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setActivePages(new Set(ASSIGNABLE_PAGES.map(p => p.key)));
      toast({ title: 'All Pages Assigned', description: 'User now has access to all pages.' });
    }
    setSaving(false);
  };

  const deselectAll = async () => {
    setSaving(true);
    const { error } = await supabase
      .from('page_access_assignments')
      .update({ is_active: false })
      .eq('user_id', userId);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setActivePages(new Set());
      toast({ title: 'All Pages Removed', description: 'User restricted to public pages only.' });
    }
    setSaving(false);
  };

  const selectCategory = async (category: string) => {
    setSaving(true);
    const categoryPages = ASSIGNABLE_PAGES.filter(p => p.category === category);
    const upserts = categoryPages.map(p => ({
      user_id: userId,
      page_key: p.key,
      assigned_by: adminId,
      is_active: true,
    }));
    const { error } = await supabase
      .from('page_access_assignments')
      .upsert(upserts, { onConflict: 'user_id,page_key' });
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setActivePages(prev => {
        const next = new Set(prev);
        categoryPages.forEach(p => next.add(p.key));
        return next;
      });
      toast({ title: `${category} Assigned`, description: `All ${category} pages enabled.` });
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="text-center py-4 text-muted-foreground text-sm">Loading page access...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold">Page Access</span>
          <Badge variant="secondary" className="text-xs">
            {activePages.size}/{ASSIGNABLE_PAGES.length}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-xs" onClick={selectAll} disabled={saving}>
            <CheckCircle2 className="w-3 h-3 mr-1" /> All
          </Button>
          <Button variant="outline" size="sm" className="text-xs" onClick={deselectAll} disabled={saving}>
            <XCircle className="w-3 h-3 mr-1" /> None
          </Button>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Toggle individual pages this user can access. Without any assignments, they can only see public pages.
      </p>

      {PAGE_CATEGORIES.map(category => {
        const categoryPages = ASSIGNABLE_PAGES.filter(p => p.category === category);
        const assignedInCategory = categoryPages.filter(p => activePages.has(p.key)).length;

        return (
          <div key={category} className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  {category}
                </span>
                <Badge variant="outline" className="text-xs">
                  {assignedInCategory}/{categoryPages.length}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-6 px-2"
                onClick={() => selectCategory(category)}
                disabled={saving}
              >
                Select All
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
              {categoryPages.map(page => (
                <label
                  key={page.key}
                  className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors text-sm ${
                    activePages.has(page.key) ? 'bg-primary/10 border-primary' : 'border-border hover:bg-muted/50'
                  }`}
                >
                  <Checkbox
                    checked={activePages.has(page.key)}
                    disabled={saving}
                    onCheckedChange={(checked) => togglePage(page.key, !!checked)}
                  />
                  <span className="truncate text-xs">{page.label}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
