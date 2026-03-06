// ============================================================================
// AstraNova Visitor Analytics — Admin dashboard for visitor telemetry
// Shows visitor data, geo distribution, device stats, and traffic trends
// ============================================================================

import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users, Globe, Monitor, MapPin, Clock, Search, Download,
  ArrowUpDown, ChevronLeft, ChevronRight, Smartphone, Laptop,
  Tablet, Eye, TrendingUp, BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Visitor {
  id: string;
  full_name: string;
  email: string;
  mobile: string | null;
  ip_address: string | null;
  country: string | null;
  city: string | null;
  region: string | null;
  timezone: string | null;
  isp: string | null;
  device_type: string | null;
  browser: string | null;
  browser_version: string | null;
  operating_system: string | null;
  screen_resolution: string | null;
  language: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  page_visited: string;
  total_visits: number;
  first_visit_at: string;
  last_visit_at: string;
}

const deviceIcon: Record<string, React.ReactNode> = {
  Mobile: <Smartphone className="w-3.5 h-3.5" />,
  Tablet: <Tablet className="w-3.5 h-3.5" />,
  Desktop: <Laptop className="w-3.5 h-3.5" />,
};

export const AstraNovaVisitorAnalytics = () => {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<keyof Visitor>("last_visit_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);
  const perPage = 20;

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("astranova_visitors" as any)
      .select("*")
      .order("last_visit_at", { ascending: false })
      .limit(1000);

    if (!error && data) {
      setVisitors(data as unknown as Visitor[]);
    }
    setLoading(false);
  };

  // Stats
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const todayVisitors = visitors.filter(v => new Date(v.first_visit_at).toDateString() === today).length;
    const countries = new Set(visitors.map(v => v.country).filter(Boolean));
    const devices = visitors.reduce((acc, v) => {
      const d = v.device_type || "Unknown";
      acc[d] = (acc[d] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const browsers = visitors.reduce((acc, v) => {
      const b = v.browser || "Unknown";
      acc[b] = (acc[b] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const topCountries = visitors.reduce((acc, v) => {
      const c = v.country || "Unknown";
      acc[c] = (acc[c] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return { total: visitors.length, todayVisitors, countries: countries.size, devices, browsers, topCountries };
  }, [visitors]);

  // Filtered + sorted
  const filtered = useMemo(() => {
    let result = visitors;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(v =>
        v.full_name.toLowerCase().includes(q) ||
        v.email.toLowerCase().includes(q) ||
        (v.country?.toLowerCase().includes(q)) ||
        (v.city?.toLowerCase().includes(q)) ||
        (v.ip_address?.includes(q))
      );
    }
    result.sort((a, b) => {
      const aVal = a[sortField] ?? "";
      const bVal = b[sortField] ?? "";
      const cmp = String(aVal).localeCompare(String(bVal));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return result;
  }, [visitors, search, sortField, sortDir]);

  const paginated = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const toggleSort = (field: keyof Visitor) => {
    if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const exportCSV = () => {
    const headers = ["Name", "Email", "Mobile", "IP", "Country", "City", "Device", "Browser", "OS", "First Visit", "Last Visit"];
    const rows = filtered.map(v => [
      v.full_name, v.email, v.mobile || "", v.ip_address || "", v.country || "", v.city || "",
      v.device_type || "", v.browser || "", v.operating_system || "",
      new Date(v.first_visit_at).toLocaleString(), new Date(v.last_visit_at).toLocaleString()
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `astranova-visitors-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Users, label: "Total Visitors", value: stats.total, color: "text-primary" },
          { icon: TrendingUp, label: "Today", value: stats.todayVisitors, color: "text-emerald-400" },
          { icon: Globe, label: "Countries", value: stats.countries, color: "text-violet-400" },
          { icon: Monitor, label: "Devices", value: Object.keys(stats.devices).length + " types", color: "text-amber-400" },
        ].map((s, i) => (
          <div key={i} className="p-4 rounded-xl bg-card/60 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <s.icon className={cn("w-4 h-4", s.color)} />
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</span>
            </div>
            <p className="text-2xl font-display font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Distribution Cards */}
      <div className="grid md:grid-cols-3 gap-3">
        {/* Top Countries */}
        <div className="p-4 rounded-xl bg-card/60 border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">Top Countries</span>
          </div>
          <div className="space-y-2">
            {Object.entries(stats.topCountries).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([country, count]) => (
              <div key={country} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{country}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${(count / stats.total) * 100}%` }} />
                  </div>
                  <span className="text-xs font-mono w-6 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Device Types */}
        <div className="p-4 rounded-xl bg-card/60 border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <Monitor className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">Device Types</span>
          </div>
          <div className="space-y-2">
            {Object.entries(stats.devices).sort((a, b) => b[1] - a[1]).map(([device, count]) => (
              <div key={device} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {deviceIcon[device] || <Monitor className="w-3.5 h-3.5" />}
                  <span className="text-xs text-muted-foreground">{device}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${(count / stats.total) * 100}%` }} />
                  </div>
                  <span className="text-xs font-mono w-6 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Browsers */}
        <div className="p-4 rounded-xl bg-card/60 border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">Browsers</span>
          </div>
          <div className="space-y-2">
            {Object.entries(stats.browsers).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([browser, count]) => (
              <div key={browser} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{browser}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${(count / stats.total) * 100}%` }} />
                  </div>
                  <span className="text-xs font-mono w-6 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search + Export */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search by name, email, country, city, or IP..."
            className="pl-9 bg-background/50"
          />
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </Button>
        <Button variant="outline" size="sm" onClick={fetchVisitors} className="gap-1.5">
          Refresh
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-card/80 border-b border-border/50">
                {[
                  { field: "full_name" as keyof Visitor, label: "Name" },
                  { field: "email" as keyof Visitor, label: "Email" },
                  { field: "mobile" as keyof Visitor, label: "Mobile" },
                  { field: "country" as keyof Visitor, label: "Location" },
                  { field: "device_type" as keyof Visitor, label: "Device" },
                  { field: "browser" as keyof Visitor, label: "Browser" },
                  { field: "ip_address" as keyof Visitor, label: "IP Address" },
                  { field: "last_visit_at" as keyof Visitor, label: "Last Visit" },
                ].map(col => (
                  <th
                    key={col.field}
                    onClick={() => toggleSort(col.field)}
                    className="px-3 py-2.5 text-left text-muted-foreground font-semibold uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors"
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                ))}
                <th className="px-3 py-2.5 text-left text-muted-foreground font-semibold uppercase tracking-wider">Details</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(v => (
                <tr key={v.id} className="border-b border-border/30 hover:bg-card/40 transition-colors">
                  <td className="px-3 py-2.5 font-medium">{v.full_name}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{v.email}</td>
                  <td className="px-3 py-2.5 text-muted-foreground font-mono">{v.mobile || "—"}</td>
                  <td className="px-3 py-2.5">
                    <div>
                      <span>{v.city || ""}{v.city && v.country ? ", " : ""}{v.country || "—"}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-1.5">
                      {deviceIcon[v.device_type || ""] || <Monitor className="w-3 h-3" />}
                      <span>{v.device_type || "—"}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {v.browser || "—"}{v.browser_version ? ` ${v.browser_version.split('.')[0]}` : ""}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-muted-foreground">{v.ip_address || "—"}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {new Date(v.last_visit_at).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-[10px]"
                      onClick={() => setSelectedVisitor(selectedVisitor?.id === v.id ? null : v)}
                    >
                      <Eye className="w-3 h-3" />
                    </Button>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={9} className="text-center py-8 text-muted-foreground">No visitors found</td></tr>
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
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage(p => p - 1)} disabled={page === 0}>
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <span className="text-xs font-mono">{page + 1} / {totalPages}</span>
            <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1}>
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      {selectedVisitor && (
        <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-5 animate-in fade-in-0 slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold">{selectedVisitor.full_name}</h3>
            <Button variant="ghost" size="sm" onClick={() => setSelectedVisitor(null)}>Close</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            {[
              { label: "Email", value: selectedVisitor.email },
              { label: "Mobile", value: selectedVisitor.mobile || "—" },
              { label: "IP Address", value: selectedVisitor.ip_address || "—" },
              { label: "ISP", value: selectedVisitor.isp || "—" },
              { label: "Country", value: selectedVisitor.country || "—" },
              { label: "City", value: selectedVisitor.city || "—" },
              { label: "Region", value: selectedVisitor.region || "—" },
              { label: "Timezone", value: selectedVisitor.timezone || "—" },
              { label: "Device", value: selectedVisitor.device_type || "—" },
              { label: "Browser", value: `${selectedVisitor.browser || "—"} ${selectedVisitor.browser_version || ""}` },
              { label: "OS", value: selectedVisitor.operating_system || "—" },
              { label: "Screen", value: selectedVisitor.screen_resolution || "—" },
              { label: "Language", value: selectedVisitor.language || "—" },
              { label: "Referrer", value: selectedVisitor.referrer || "Direct" },
              { label: "UTM Source", value: selectedVisitor.utm_source || "—" },
              { label: "UTM Campaign", value: selectedVisitor.utm_campaign || "—" },
              { label: "First Visit", value: new Date(selectedVisitor.first_visit_at).toLocaleString() },
              { label: "Last Visit", value: new Date(selectedVisitor.last_visit_at).toLocaleString() },
              { label: "Page", value: selectedVisitor.page_visited },
              { label: "Total Visits", value: String(selectedVisitor.total_visits) },
            ].map((item, i) => (
              <div key={i}>
                <span className="text-muted-foreground/60 text-[10px] uppercase tracking-wider">{item.label}</span>
                <p className="font-mono mt-0.5 break-all">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
