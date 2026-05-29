"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import { Search, Filter, Activity, AlertTriangle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";

const statusColors: Record<string, "info" | "warning" | "success" | "secondary"> = {
  NEW: "info",
  REVIEWED: "warning",
  FIXED: "success",
  IGNORED: "secondary",
};

const statusBarColor = (val: number) => {
  if (val < 10) return "bg-red-500";
  if (val < 30) return "bg-yellow-500";
  return "bg-emerald-500";
};

const statusTextColor = (val: number) => {
  if (val < 10) return "text-red-500";
  if (val < 30) return "text-yellow-500";
  return "text-emerald-500";
};

export default function WastePage() {
  const { toast } = useToast();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState("all");
  const [status, setStatus] = useState("all");

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (provider !== "all") params.set("provider", provider);
      if (status !== "all") params.set("status", status);
      const res = await fetch(`/api/waste?${params.toString()}`);
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast({ title: "Failed to load waste items", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, [provider, status]);

  const handleIgnore = async (id: string) => {
    try {
      await fetch(`/api/waste/${id}/ignore`, { method: "POST" });
      toast({ title: "Waste item ignored" });
      fetchItems();
    } catch {
      toast({ title: "Failed to ignore item", variant: "destructive" });
    }
  };

  const handleFix = async (id: string) => {
    try {
      const res = await fetch(`/api/waste/${id}/fix`, { method: "POST" });
      const data = await res.json();
      toast({ title: "Fix command generated", description: "Check the details dialog for the command." });
      fetchItems();
    } catch {
      toast({ title: "Failed to generate fix", variant: "destructive" });
    }
  };

  const totalSavings = items.reduce((a: number, b: any) => a + b.estimatedSavings, 0);
  const totalCost = items.reduce((a: number, b: any) => a + b.currentCost, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Waste Analysis</h1>
          <p className="text-muted-foreground">
            {loading ? "Loading..." : `${items.length} waste items found · ${formatCurrency(totalSavings)} potential savings`}
          </p>
        </div>
      </div>

      {!loading && items.length > 0 && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Waste Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-500">{formatCurrency(totalCost)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Potential Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-emerald-500">{formatCurrency(totalSavings)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Items Detected</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{items.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Fixed Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {items.length > 0
                  ? Math.round((items.filter((i: any) => i.status === "FIXED").length / items.length) * 100)
                  : 0}%
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search resources..." className="pl-9" />
        </div>
        <Select value={provider} onValueChange={setProvider}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Provider" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Providers</SelectItem>
            <SelectItem value="AWS">AWS</SelectItem>
            <SelectItem value="AZURE">Azure</SelectItem>
            <SelectItem value="GCP">GCP</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="NEW">New</SelectItem>
            <SelectItem value="REVIEWED">Reviewed</SelectItem>
            <SelectItem value="FIXED">Fixed</SelectItem>
            <SelectItem value="IGNORED">Ignored</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" onClick={fetchItems}>
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {loading ? (
        <Card>
          <CardContent className="p-6 space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </CardContent>
        </Card>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No waste items found</h3>
            <p className="text-muted-foreground text-center max-w-md">
              {provider !== "all" || status !== "all"
                ? "Try changing your filters."
                : "Connect a cloud account and run a scan to detect waste."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Resource</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                  <TableHead>Utilization</TableHead>
                  <TableHead className="text-right">Savings</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{item.resourceName}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.provider}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.resourceType}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.region}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(item.currentCost)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={item.utilization} className={`h-2 w-20 ${statusBarColor(item.utilization)}`} />
                        <span className={`text-sm font-medium ${statusTextColor(item.utilization)}`}>
                          {formatPercentage(item.utilization)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium text-emerald-500">{formatCurrency(item.estimatedSavings)}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[item.status] || "secondary"}>{item.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">Details</Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{item.resourceName}</DialogTitle>
                              <DialogDescription>
                                {item.resourceType} · {item.region} · {item.provider}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-lg bg-muted p-3">
                                  <p className="text-sm text-muted-foreground">Current Cost</p>
                                  <p className="text-xl font-bold text-red-500">{formatCurrency(item.currentCost)}</p>
                                </div>
                                <div className="rounded-lg bg-muted p-3">
                                  <p className="text-sm text-muted-foreground">Estimated Savings</p>
                                  <p className="text-xl font-bold text-emerald-500">{formatCurrency(item.estimatedSavings)}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium mb-1">Utilization ({item.utilizationType})</p>
                                <Progress value={item.utilization} className="h-2" />
                                <p className="text-sm text-muted-foreground mt-1">{formatPercentage(item.utilization)}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium mb-1">Recommended Action</p>
                                <Badge>{item.recommendedAction?.replace("_", " ") || "Review"}</Badge>
                              </div>
                              <Button className="w-full" onClick={() => handleFix(item.id)}>Execute Fix</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        {item.status !== "IGNORED" && item.status !== "FIXED" && (
                          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => handleIgnore(item.id)}>Ignore</Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
