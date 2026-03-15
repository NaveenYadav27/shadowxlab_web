// ============================================================================
// Platform Traffic Analytics — Admin dashboard for site-wide visitor tracking
// ============================================================================

import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users, Globe, Monitor, MapPin, Clock, Search, Download,
  ArrowUpDown, ChevronLeft, ChevronRight, Smartphone, Laptop,
  Tablet, Eye, TrendingUp, BarChart3, FileText, Route, Timer,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TrafficEntry {
  id: string;
  session_id: string;
  user_id: string | null;
  page_path: string;
  page_title: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  device_type: string | null;
  browser: string | null;
  operating_system: string | null;
  screen_resolution: string | null;
  language: string | null;
  country: string | null;
  city: string | null;
  ip_address: string | null;
  is_authenticated: boolean;
  duration_seconds: number;
  created_at: string;
}

type TimeRange = "24h" | "7d" | "30d" | "all";

const deviceIcon: Record<string, React.ReactNode> = {
  Mobile: <Smartphone className="w-3.5 h-3.5" />,
  Tablet: <Tablet className="w-3.5 h-3.5" />,
  Desktop: <Laptop className="w-3.5 h-3.5" />,
};

export const PlatformTrafficDashboard = () => {
  const [traffic, setTraffic] = useState<TrafficEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [timeRange, setTimeRange] = useState<TimeRange>("7d");
  const [sortField, setSortField] = useState<keyof TrafficEntry>("created_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);
  const perPage = 25;

  const fetchTraffic = async () => {
    setLoading(true);
    let query = supabase
      .from("platform_traffic" as any)
      .select("*")
      .order("created_at", { ascending: false });

    if (timeRange !== "all") {
      const now = new Date();
      const offset = timeRange === "24h" ? 1 : timeRange === "7d" ? 7 : 30;
      const since = new Date(now.getTime() - offset * 24 * 60 * 60 * 1000).toISOString();
      query = query.gte("created_at", since);
    }

    // Fetch up to 2000 entries
    const { data, error } = await query.limit(2000);
    if (!error && data) setTraffic(data as any);
    setLoading(false);
  };

  useEffect(() => {
    fetchTraffic();
  }, [timeRange]);

  // Stats
  const stats = useMemo(() => {
    const uniqueSessions = new Set(traffic.map(t => t.session_id)).size;
    const uniquePages = new Set(traffic.map(t => t.page_path)).size;
    const authenticated = traffic.filter(t => t.is_authenticated).length;
    const anonymous = traffic.filter(t => !t.is_authenticated).length;
    
    const today = new Date().toDateString();
    const todayViews = traffic.filter(t => new Date(t.created_at).toDateString() === today).length;
    const todaySessions = new Set(traffic.filter(t => new Date(t.created_at).toDateString() === today).map(t => t.session_id)).size;

    const totalDuration = traffic.reduce((s, t) => s + (t.duration_seconds || 0), 0);
    const avgDuration = uniqueSessions > 0 ? Math.round(totalDuration / uniqueSessions) : 0;

    return { 
      totalViews: traffic.length, uniqueSessions, uniquePages, 
      authenticated, anonymous, todayViews, todaySessions, avgDuration 
    };
  }, [traffic]);

  // Top pages
  const topPages = useMemo(() => {
    const map: Record<string, number> = {};
    traffic.forEach(t => { map[t.page_path] = (map[t.page_path] || 0) + 1; });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [traffic]);

  // Device distribution
  const deviceStats = useMemo(() => {
    const map: Record<string, number> = {};
    traffic.forEach(t => {
      const d = t.device_type || "Unknown";
      map[d] = (map[d] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [traffic]);

  // Browser distribution
  const browserStats = useMemo(() => {
    const map: Record<string, number> = {};
    traffic.forEach(t => {
      const b = t.browser || "Unknown";
      map[b] = (map[b] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [traffic]);

  // OS distribution
  const osStats = useMemo(() => {
    const map: Record<string, number> = {};
    traffic.forEach(t => {
      const o = t.operating_system || "Unknown";
      map[o] = (map[o] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [traffic]);

  // Referrer distribution
  const referrerStats = useMemo(() => {
    const map: Record<string, number> = {};
    traffic.forEach(t => {
      const r = t.referrer ? new URL(t.referrer).hostname : "Direct";
      map[r] = (map[r] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [traffic]);

  // Filtered & sorted data
  const filtered = useMemo(() => {
    let data = [...traffic];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(t =>
        t.page_path.toLowerCase().includes(q) ||
        (t.browser || "").toLowerCase().includes(q) ||
        (t.device_type || "").toLowerCase().includes(q) ||
        (t.operating_system || "").toLowerCase().includes(q) ||
        (t.referrer || "").toLowerCase().includes(q) ||
        (t.session_id || "").toLowerCase().includes(q)
      );
    }
    data.sort((a, b) => {
      const av = a[sortField] ?? "";
      const bv = b[sortField] ?? "";
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return data;
  }, [traffic, search, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const pageData = filtered.slice(page * perPage, (page + 1) * perPage);

  const toggleSort = (field: keyof TrafficEntry) => {
    if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
    setPage(0);
  };

  const exportCSV = () => {
    const headers = ["Page", "Session", "Device", "Browser", "OS", "Referrer", "Authenticated", "Duration(s)", "Timestamp"];
    const rows = filtered.map(t => [
      t.page_path, t.session_id.slice(0, 8), t.device_type || "", t.browser || "",
      t.operating_system || "", t.referrer || "Direct", t.is_authenticated ? "Yes" : "No",
      t.duration_seconds, new Date(t.created_at).toLocaleString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `platform-traffic-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  const maxBarValue = Math.max(...topPages.map(p => p[1]), 1);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Time Range Filter */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          {(["24h", "7d", "30d", "all"] as TimeRange[]).map(r => (
            <Button
              key={r}
              size="sm"
              variant={timeRange === r ? "default" : "outline"}
              onClick={() => { setTimeRange(r); setPage(0); }}
              className="text-xs"
            >
              {r === "24h" ? "Last 24h" : r === "7d" ? "7 Days" : r === "30d" ? "30 Days" : "All Time"}
            </Button>
          ))}
        </div>
        <Button size="sm" variant="outline" onClick={fetchTraffic} className="gap-1.5">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<Eye className="w-4 h-4 text-cyan-400" />} label="TOTAL PAGE VIEWS" value={stats.totalViews} />
        <StatCard icon={<Users className="w-4 h-4 text-emerald-400" />} label="UNIQUE SESSIONS" value={stats.uniqueSessions} />
        <StatCard icon={<TrendingUp className="w-4 h-4 text-amber-400" />} label="TODAY" value={`${stats.todayViews} views / ${stats.todaySessions} sessions`} small />
        <StatCard icon={<Timer className="w-4 h-4 text-violet-400" />} label="AVG SESSION" value={formatDuration(stats.avgDuration)} />
      </div>

      {/* Auth breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<Route className="w-4 h-4 text-blue-400" />} label="UNIQUE PAGES" value={stats.uniquePages} />
        <StatCard icon={<Users className="w-4 h-4 text-green-400" />} label="AUTHENTICATED" value={stats.authenticated} />
        <StatCard icon={<Eye className="w-4 h-4 text-orange-400" />} label="ANONYMOUS" value={stats.anonymous} />
        <StatCard icon={<Monitor className="w-4 h-4 text-pink-400" />} label="DEVICES" value={`${deviceStats.length} types`} />
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Top Pages */}
        <div className="border border-border/50 rounded-xl p-4 bg-card/50">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" /> Top Pages
          </h3>
          <div className="space-y-2">
            {topPages.map(([path, count]) => (
              <div key={path} className="flex items-center gap-2 text-xs">
                <span className="truncate flex-1 text-muted-foreground" title={path}>
                  {path}
                </span>
                <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    style={{ width: `${(count / maxBarValue) * 100}%` }}
                  />
                </div>
                <span className="text-foreground font-medium w-8 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Device Types */}
        <div className="border border-border/50 rounded-xl p-4 bg-card/50">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Monitor className="w-4 h-4 text-emerald-400" /> Device Types
          </h3>
          <div className="space-y-2">
            {deviceStats.map(([device, count]) => {
              const maxD = Math.max(...deviceStats.map(d => d[1]), 1);
              return (
                <div key={device} className="flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1.5 w-20">
                    {deviceIcon[device] || <Monitor className="w-3.5 h-3.5" />}
                    <span className="text-muted-foreground">{device}</span>
                  </span>
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" style={{ width: `${(count / maxD) * 100}%` }} />
                  </div>
                  <span className="text-foreground font-medium w-8 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Browsers */}
        <div className="border border-border/50 rounded-xl p-4 bg-card/50">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-violet-400" /> Browsers
          </h3>
          <div className="space-y-2">
            {browserStats.map(([browser, count]) => {
              const maxB = Math.max(...browserStats.map(b => b[1]), 1);
              return (
                <div key={browser} className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground w-16 truncate">{browser}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" style={{ width: `${(count / maxB) * 100}%` }} />
                  </div>
                  <span className="text-foreground font-medium w-8 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* OS + Referrers Row */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-border/50 rounded-xl p-4 bg-card/50">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Monitor className="w-4 h-4 text-amber-400" /> Operating Systems
          </h3>
          <div className="space-y-2">
            {osStats.map(([os, count]) => {
              const maxO = Math.max(...osStats.map(o => o[1]), 1);
              return (
                <div key={os} className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground w-16 truncate">{os}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${(count / maxO) * 100}%` }} />
                  </div>
                  <span className="text-foreground font-medium w-8 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border border-border/50 rounded-xl p-4 bg-card/50">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-pink-400" /> Traffic Sources
          </h3>
          <div className="space-y-2">
            {referrerStats.map(([ref, count]) => {
              const maxR = Math.max(...referrerStats.map(r => r[1]), 1);
              return (
                <div key={ref} className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground w-28 truncate">{ref}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: `${(count / maxR) * 100}%` }} />
                  </div>
                  <span className="text-foreground font-medium w-8 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search + Export */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by page, browser, device, session..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
            className="pl-9 bg-card/50 border-border/50"
          />
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      {/* Traffic Log Table */}
      <div className="border border-border/50 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <SortHeader label="PAGE" field="page_path" current={sortField} dir={sortDir} onSort={toggleSort} />
                <SortHeader label="SESSION" field="session_id" current={sortField} dir={sortDir} onSort={toggleSort} />
                <SortHeader label="DEVICE" field="device_type" current={sortField} dir={sortDir} onSort={toggleSort} />
                <SortHeader label="BROWSER" field="browser" current={sortField} dir={sortDir} onSort={toggleSort} />
                <SortHeader label="OS" field="operating_system" current={sortField} dir={sortDir} onSort={toggleSort} />
                <th className="px-3 py-2.5 text-left text-muted-foreground font-medium">AUTH</th>
                <SortHeader label="DURATION" field="duration_seconds" current={sortField} dir={sortDir} onSort={toggleSort} />
                <SortHeader label="TIMESTAMP" field="created_at" current={sortField} dir={sortDir} onSort={toggleSort} />
              </tr>
            </thead>
            <tbody>
              {pageData.map(t => (
                <tr key={t.id} className="border-b border-border/20 hover:bg-muted/10 transition-colors">
                  <td className="px-3 py-2.5 max-w-[200px] truncate font-mono text-foreground" title={t.page_path}>
                    {t.page_path}
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {t.session_id.slice(0, 8).toUpperCase()}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="flex items-center gap-1">
                      {deviceIcon[t.device_type || ""] || <Monitor className="w-3 h-3" />}
                      <span className="text-muted-foreground">{t.device_type || "—"}</span>
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">{t.browser || "—"}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{t.operating_system || "—"}</td>
                  <td className="px-3 py-2.5">
                    <Badge variant={t.is_authenticated ? "default" : "secondary"} className="text-[10px]">
                      {t.is_authenticated ? "User" : "Anon"}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {t.duration_seconds > 0 ? formatDuration(t.duration_seconds) : "—"}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground whitespace-nowrap">
                    {new Date(t.created_at).toLocaleString("en-IN", {
                      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
                    })}
                  </td>
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-3 py-10 text-center text-muted-foreground">
                    No traffic data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Showing {page * perPage + 1}–{Math.min((page + 1) * perPage, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Subcomponents ---

function StatCard({ icon, label, value, small }: { icon: React.ReactNode; label: string; value: string | number; small?: boolean }) {
  return (
    <div className="border border-border/50 rounded-xl p-4 bg-card/50">
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
        {icon} {label}
      </div>
      <div className={cn("font-bold", small ? "text-sm" : "text-2xl")}>{value}</div>
    </div>
  );
}

function SortHeader({ label, field, current, dir, onSort }: {
  label: string; field: keyof TrafficEntry; current: keyof TrafficEntry; dir: "asc" | "desc";
  onSort: (f: keyof TrafficEntry) => void;
}) {
  return (
    <th
      className="px-3 py-2.5 text-left text-muted-foreground font-medium cursor-pointer hover:text-foreground transition-colors select-none"
      onClick={() => onSort(field)}
    >
      <span className="flex items-center gap-1">
        {label}
        <ArrowUpDown className={cn("w-3 h-3", current === field ? "text-primary" : "opacity-30")} />
      </span>
    </th>
  );
}
