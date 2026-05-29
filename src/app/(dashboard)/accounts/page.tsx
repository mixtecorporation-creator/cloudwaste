"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import { Cloud, Plus, RefreshCw, Trash2, BarChart3 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AccountsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [newName, setNewName] = useState("");
  const [newProvider, setNewProvider] = useState("");
  const [newAccountId, setNewAccountId] = useState("");

  const fetchAccounts = async () => {
    try {
      const res = await fetch("/api/accounts");
      const data = await res.json();
      setAccounts(Array.isArray(data) ? data : []);
    } catch {
      toast({ title: "Failed to load accounts", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAccounts(); }, []);

  const handleConnect = async () => {
    if (!newName || !newProvider || !newAccountId) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setConnecting(true);
    try {
      const res = await fetch("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          provider: newProvider,
          accountId: newAccountId,
          credentials: { roleArn: "arn:aws:iam::" + newAccountId + ":role/CloudWasteReadOnly" },
        }),
      });
      if (!res.ok) throw new Error("Failed to connect");
      toast({ title: "Account connected successfully" });
      setNewName("");
      setNewProvider("");
      setNewAccountId("");
      fetchAccounts();
    } catch {
      toast({ title: "Failed to connect account", variant: "destructive" });
    } finally {
      setConnecting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/accounts/${id}`, { method: "DELETE" });
      toast({ title: "Account disconnected" });
      fetchAccounts();
    } catch {
      toast({ title: "Failed to disconnect", variant: "destructive" });
    }
  };

  const handleScan = async (_id: string) => {
    toast({ title: "Scan triggered", description: "This may take a few minutes." });
    try {
      await fetch("/api/scan", { method: "POST" });
      fetchAccounts();
    } catch {
      toast({ title: "Scan failed", variant: "destructive" });
    }
  };

  const providerIcons: Record<string, any> = { AWS: Cloud, AZURE: Cloud, GCP: Cloud };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cloud Accounts</h1>
          <p className="text-muted-foreground">Manage your connected cloud providers</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Connect Account</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Connect Cloud Account</DialogTitle>
              <DialogDescription>Enter your cloud account details to connect.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Account Name</Label>
                <Input placeholder="Production AWS" value={newName} onChange={(e) => setNewName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Provider</Label>
                <Select value={newProvider} onValueChange={setNewProvider}>
                  <SelectTrigger><SelectValue placeholder="Select provider" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AWS">Amazon Web Services</SelectItem>
                    <SelectItem value="AZURE">Microsoft Azure</SelectItem>
                    <SelectItem value="GCP">Google Cloud Platform</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Account ID</Label>
                <Input placeholder="123456789012" value={newAccountId} onChange={(e) => setNewAccountId(e.target.value)} />
              </div>
              <Button className="w-full" onClick={handleConnect} disabled={connecting}>
                {connecting ? "Connecting..." : "Connect Account"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}><CardHeader><Skeleton className="h-20 w-full" /></CardHeader><CardContent><Skeleton className="h-24 w-full" /></CardContent></Card>
          ))}
        </div>
      ) : accounts.length === 0 ? (
        <Card className="border-dashed border-2">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Cloud className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No accounts connected</h2>
            <p className="text-muted-foreground mb-6 max-w-md text-center">
              Connect your AWS, Azure, or GCP account to start detecting waste.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg"><Plus className="mr-2 h-5 w-5" /> Connect Your First Account</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Connect Cloud Account</DialogTitle>
                  <DialogDescription>Enter your cloud account details.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Account Name</Label>
                    <Input placeholder="Production AWS" value={newName} onChange={(e) => setNewName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Provider</Label>
                    <Select value={newProvider} onValueChange={setNewProvider}>
                      <SelectTrigger><SelectValue placeholder="Select provider" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AWS">Amazon Web Services</SelectItem>
                        <SelectItem value="AZURE">Microsoft Azure</SelectItem>
                        <SelectItem value="GCP">Google Cloud Platform</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Account ID</Label>
                    <Input placeholder="123456789012" value={newAccountId} onChange={(e) => setNewAccountId(e.target.value)} />
                  </div>
                  <Button className="w-full" onClick={handleConnect} disabled={connecting}>
                    {connecting ? "Connecting..." : "Connect Account"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account: any) => {
            const Icon = providerIcons[account.provider] || Cloud;
            return (
              <Card key={account.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{account.name}</CardTitle>
                        <CardDescription>{account.provider} · {account.accountId}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={account.isActive ? "success" : "secondary"}>
                      {account.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Waste Items</span>
                      <span className="font-medium">{account._count?.wasteItems || 0} detected</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Last Scan</span>
                      <span className="font-medium">{account.lastScannedAt ? formatDate(account.lastScannedAt) : "Never"}</span>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => handleScan(account.id)}>
                        <RefreshCw className="mr-2 h-4 w-4" /> Scan
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => router.push("/waste")}>
                        <BarChart3 className="mr-2 h-4 w-4" /> Waste
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(account.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
