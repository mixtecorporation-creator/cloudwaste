import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, BarChart3, Zap, Users, FileText, TrendingDown } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-Time Waste Detection",
    description: "Scan 100+ resource types. Find idle EC2, unattached EBS, orphaned snapshots, unused IPs, underutilized RDS — all in one dashboard.",
  },
  {
    icon: TrendingDown,
    title: "One-Click Savings",
    description: "Get recommended actions with estimated savings. Execute fixes via Terraform or CLI with one click.",
  },
  {
    icon: FileText,
    title: "Weekly Optimization Reports",
    description: "Every Monday: total waste, top 5 opportunities, actions taken, projected annual savings.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Invite your DevOps team. Role-based access. Slack alerts. Audit trail for every action.",
  },
];

const stats = [
  { value: "$50K", label: "Average annual savings" },
  { value: "2 min", label: "Setup time" },
  { value: "30%", label: "Average waste reduction" },
  { value: "100+", label: "Resource types scanned" },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$299",
    period: "/month",
    description: "For small teams getting started with cloud optimization",
    features: ["1 cloud account", "Up to 10 resources scanned", "Weekly email reports", "Basic Slack alerts", "14-day free trial"],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$599",
    period: "/month",
    description: "For growing teams with multiple cloud accounts",
    features: ["5 cloud accounts", "Unlimited resources", "Priority support", "Slack digest channel", "Custom alert rules", "PDF export reports"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with complex cloud infrastructure",
    features: ["10+ cloud accounts", "Dedicated success manager", "SLA guarantee", "SSO/SAML", "Custom integrations", "API access"],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    q: "Is my data secure?",
    a: "Yes. We use read-only IAM roles. Credentials encrypted at rest (AES-256). SOC 2 Type II compliant.",
  },
  {
    q: "How long does setup take?",
    a: "2 minutes. Connect your cloud account via OAuth or IAM role. First scan starts immediately.",
  },
  {
    q: "What if we don't save money?",
    a: "If you don't save at least 3x your subscription cost in the first month, we'll refund the difference.",
  },
  {
    q: "Which cloud providers do you support?",
    a: "AWS, Azure, and GCP. We support multiple accounts per provider.",
  },
  {
    q: "Can I invite my team?",
    a: "Yes! You can invite unlimited team members with role-based access (Admin, DevOps, Viewer).",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <BarChart3 className="h-4 w-4 text-primary-foreground" />
            </div>
            CloudWaste
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Sign in</Link>
            <Button asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="container py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-4">Save 30% on cloud costs</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Stop Burning <span className="text-primary">30%</span> of Your Cloud Budget
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              CloudWaste automatically finds idle AWS, Azure, and GCP resources in real-time.
              Companies save $50K–$500K/year. Connect in 2 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="xl" className="text-base">
                <Link href="/signup">Start Free Trial <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="text-base">
                <Link href="#features">See How It Works</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">14-day free trial. No credit card required.</p>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-border/40 bg-muted/30">
          <div className="container py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Optimize Cloud Costs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From real-time detection to one-click fixes, CloudWaste gives your team the tools to eliminate cloud waste.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/40">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-2">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-muted/30 border-y border-border/40 py-24">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-lg text-muted-foreground">All plans include a 14-day free trial. No credit card required.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricingTiers.map((tier) => (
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
                    <CardDescription className="mt-2">{tier.description}</CardDescription>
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
                      <Link href="/signup">{tier.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="container py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border/40 bg-muted/30">
          <div className="container py-24 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Saving on Cloud Costs Today</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of DevOps teams saving millions on cloud infrastructure.
            </p>
            <Button asChild size="xl" className="text-base">
              <Link href="/signup">Start Free Trial <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 CloudWaste. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
