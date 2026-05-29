"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, Cloud, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const steps = [
  { title: "Company Profile", description: "Tell us about your company" },
  { title: "Connect Cloud", description: "Connect your cloud provider" },
  { title: "Scan Setup", description: "Configure your first scan" },
  { title: "Ready", description: "You're all set" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [companyName, setCompanyName] = useState(session?.user?.companyName || "");
  const [teamSize, setTeamSize] = useState("10-50");
  const [provider, setProvider] = useState("");
  const [loading, setLoading] = useState(false);

  const progress = ((step + 1) / steps.length) * 100;

  const saveProgress = async (targetStep: number) => {
    setLoading(true);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: targetStep,
          companyName,
          teamSize: parseInt(teamSize),
          provider,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      await update();
    } catch (err) {
      toast({ title: "Error saving progress", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (step < 3) {
      await saveProgress(step + 1);
      setStep(step + 1);
    } else {
      await saveProgress(4);
      router.push("/dashboard");
    }
  };

  const handleSkip = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-[600px]">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <BarChart3 className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">{steps[step].title}</CardTitle>
          <CardDescription>{steps[step].description}</CardDescription>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Step {step + 1} of {steps.length}</p>
          </div>
        </CardHeader>
        <CardContent>
          {step === 0 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Acme Inc." />
              </div>
              <div className="space-y-2">
                <Label>Team Size</Label>
                <Select value={teamSize} onValueChange={setTeamSize}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-10">1-10 employees</SelectItem>
                    <SelectItem value="10-50">10-50 employees</SelectItem>
                    <SelectItem value="50-200">50-200 employees</SelectItem>
                    <SelectItem value="200+">200+ employees</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Primary Cloud Provider</Label>
                <Select value={provider} onValueChange={setProvider}>
                  <SelectTrigger><SelectValue placeholder="Select provider" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AWS">Amazon Web Services</SelectItem>
                    <SelectItem value="AZURE">Microsoft Azure</SelectItem>
                    <SelectItem value="GCP">Google Cloud Platform</SelectItem>
                    <SelectItem value="MULTI">Multi-cloud</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {["AWS", "AZURE", "GCP"].map((p) => (
                  <button
                    key={p}
                    onClick={() => setProvider(p)}
                    className={`flex flex-col items-center gap-3 rounded-lg border-2 p-6 transition-colors ${
                      provider === p ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    <Cloud className="h-8 w-8" />
                    <span className="font-medium">{p}</span>
                    <span className="text-xs text-muted-foreground">
                      {p === "AWS" ? "IAM Role" : p === "AZURE" ? "Service Principal" : "Service Account"}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center">
                You can connect multiple accounts later from the Accounts page.
              </p>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <div className="rounded-lg border p-6 text-center">
                <Cloud className="h-12 w-12 mx-auto text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Automatic Daily Scans</h3>
                <p className="text-muted-foreground">
                  CloudWaste will automatically scan your connected cloud accounts daily
                  and detect waste. You can also trigger manual scans anytime.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium text-sm">What we'll detect:</h4>
                {["Idle EC2 instances (<10% CPU)", "Unattached EBS volumes", "Orphaned snapshots", "Underutilized RDS instances", "Unused Elastic IPs"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-6 text-center">
              <CheckCircle2 className="h-16 w-16 mx-auto text-emerald-500" />
              <div>
                <h3 className="text-xl font-semibold mb-2">You're all set!</h3>
                <p className="text-muted-foreground">
                  Your company profile is saved. Head to the dashboard to see your cloud waste analysis.
                </p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {step > 0 ? (
            <Button variant="outline" onClick={() => setStep(step - 1)} disabled={loading}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
          ) : <div />}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleSkip} disabled={loading}>
              Skip
            </Button>
            <Button onClick={handleNext} disabled={loading || (step === 0 && (!companyName || !provider))}>
              {step === 3 ? "Go to Dashboard" : "Continue"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
