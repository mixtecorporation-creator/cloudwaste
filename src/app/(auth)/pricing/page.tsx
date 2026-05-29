import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, BarChart3 } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$299",
    period: "/month",
    features: ["1 cloud account", "Up to 10 resources scanned", "Weekly email reports", "Basic Slack alerts", "14-day free trial", "Email support"],
  },
  {
    name: "Pro",
    price: "$599",
    period: "/month",
    features: ["5 cloud accounts", "Unlimited resources", "Priority support", "Slack digest channel", "Custom alert rules", "PDF export reports", "API access"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["10+ cloud accounts", "Dedicated success manager", "SLA guarantee", "SSO/SAML", "Custom integrations", "On-premise option", "24/7 phone support"],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40">
        <div className="container flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <BarChart3 className="h-4 w-4 text-primary-foreground" />
            </div>
            CloudWaste
          </Link>
        </div>
      </header>
      <main className="container py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground">All plans include a 14-day free trial. No credit card required.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`relative border-border/40 ${tier.popular ? 'border-primary shadow-lg shadow-primary/10' : ''}`}>
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{tier.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground ml-1">{tier.period}</span>
                </div>
                <CardDescription className="mt-2">Per month, billed monthly</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full" variant={tier.popular ? "default" : "outline"}>
                  <Link href="/signup">{tier.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
