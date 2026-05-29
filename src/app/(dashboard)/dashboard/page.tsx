"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import { AlertTriangle, TrendingDown, Cloud, Scan, FileText, Activity, Cpu, MemoryStick, HardDrive, Plus, BarChart3 } from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const costData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  spend: Math.round(2000 + Math.random() * 1000),
  waste: Math.round(300 + Math.random() * 400),
}));

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}><CardHeader className="pb-2"><Skeleton className="h-4 w-24" /></CardHeader><CardContent><Skeleton className="h-8 w-32" /></CardContent></Card>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-7">
          <Card className="md:col-span-4"><CardHeader><Skeleton className="h-5 w-32" /></CardHeader><CardContent><Skeleton className="h-[300px] w-full" /></CardContent></Card>
          <Card className="md:col-span-3"><CardHeader><Skeleton className="h-5 w-40" /></CardHeader><CardContent className="space-y-4"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></CardContent></Card>
        </div>
      </div>
    );
  }

  const totalSpend = data?.totalMonthlySpend || 0;
  const totalWaste = data?.totalMonthlyWaste || 0;
  const wastePercent = data?.wastePercent || 0;
  const totalSavings = data?.totalSavings || 0;
  const accountsCount = data?.accounts || 0;
  const topWaste = data?.topWaste || [];
  const util = data?.utilization || { cpu: 0, memory: 0, storage: 0 };

  const utilizationColor = (val: number) => {
    if (val < 10) return "text-red-500";
    if (val < 30) return "text-yellow-500";
    return "text-emerald-500";
  };

  const utilizationBarColor = (val: number) => {
    if (val < 10) return "bg-red-500";
    if (val < 30) return "bg-yellow-500";
    return "bg-emerald-500";
  };

  const utilItems = [
    { name: "CPU", value: Math.round(util.cpu), icon: Cpu },
    { name: "Memory", value: Math.round(util.memory), icon: MemoryStick },
    { name: "Storage", value: Math.round(util.storage), icon: HardDrive },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {session?.user?.name || "User"} · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex gap-2">
          {accountsCount === 0 ? (
            <Button onClick={() => router.push("/accounts")}>
              <Plus className="mr-2 h-4 w-4" /> Connect Account
            </Button>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => router.push("/reports")}>
                <FileText className="mr-2 h-4 w-4" /> View Report
              </Button>
              <Button size="sm" onClick={() => router.push("/accounts")}>
                <Scan className="mr-2 h-4 w-4" /> Scan Now
              </Button>
            </>
          )}
        </div>
      </div>

      {accountsCount === 0 ? (
        <Card className="border-dashed border-2">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Cloud className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No cloud accounts connected</h2>
            <p className="text-muted-foreground mb-6 max-w-md text-center">
              Connect your AWS, Azure, or GCP account to start detecting waste and saving money.
            </p>
            <Button size="lg" onClick={() => router.push("/accounts")}>
              <Plus className="mr-2 h-5 w-5" /> Connect Your First Account
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Monthly Spend</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(totalSpend)}</div>
                <p className="text-xs text-muted-foreground">Estimated monthly</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Waste Detected</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-500">{formatCurrency(totalWaste)}</div>
                <p className="text-xs text-muted-foreground">{formatPercentage(wastePercent)} of total spend</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Potential Savings</CardTitle>
                <TrendingDown className="h-4 w-4 text-emerald-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-500">{formatCurrency(totalSavings)}</div>
                <p className="text-xs text-muted-foreground">After recommended actions</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Accounts</CardTitle>
                <Cloud className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{accountsCount}</div>
                <p className="text-xs text-muted-foreground">{data?.newWasteCount || 0} new waste items</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-7">
            <Card className="md:col-span-4">
              <CardHeader>
                <CardTitle>Cost Trend</CardTitle>
                <CardDescription>Last 30 days spend vs waste</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={costData}>
                      <defs>
                        <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="wasteGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v: any) => `$${v}`} />
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} labelStyle={{ color: "hsl(var(--foreground))" }} formatter={(value: any) => [`$${value}`, undefined]} />
                      <Area type="monotone" dataKey="spend" stroke="#3b82f6" fill="url(#spendGrad)" strokeWidth={2} name="Spend" />
                      <Area type="monotone" dataKey="waste" stroke="#ef4444" fill="url(#wasteGrad)" strokeWidth={2} name="Waste" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-3">
              <CardHeader>
                <CardTitle>Resource Utilization</CardTitle>
                <CardDescription>Average across waste items</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {utilItems.map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </span>
                      <span className={utilizationColor(item.value)}>{item.value}%</span>
                    </div>
                    <Progress value={item.value} className={`h-2 ${utilizationBarColor(item.value)}`} />
                  </div>
                ))}
                {utilItems.every((i) => i.value === 0) && (
                  <p className="text-sm text-muted-foreground text-center py-8">No utilization data yet</p>
                )}
              </CardContent>
            </Card>
          </div>

          {topWaste.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Top Cost-Saving Opportunities</CardTitle>
                <CardDescription>Prioritized by potential savings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topWaste.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Activity className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge variant="outline" className="text-xs">{item.type}</Badge>
                            <span>{formatCurrency(item.cost)}/mo</span>
                            {item.region && <span>· {item.region}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Savings</p>
                          <p className="text-lg font-bold text-emerald-500">{formatCurrency(item.savings)}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => router.push(`/waste?highlight=${item.id}`)}>Review</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {topWaste.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BarChart3 className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No waste detected yet</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  Run a scan on your connected accounts to find cost-saving opportunities.
                </p>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
