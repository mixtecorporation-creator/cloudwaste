"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CreditCard, Download, FileText } from "lucide-react";

const invoices = [
  { id: "in_1", stripeInvoiceId: "in_abc123", amount: 29900, currency: "usd", status: "paid", pdfUrl: "#", createdAt: new Date("2024-01-01") },
  { id: "in_2", stripeInvoiceId: "in_def456", amount: 29900, currency: "usd", status: "paid", pdfUrl: "#", createdAt: new Date("2024-02-01") },
  { id: "in_3", stripeInvoiceId: "in_ghi789", amount: 29900, currency: "usd", status: "open", pdfUrl: "#", createdAt: new Date("2024-03-01") },
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Billing</h1>
          <p className="text-muted-foreground">Manage your subscription and billing</p>
        </div>
      </div>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
          <CardDescription>Current plan and status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold">Starter Plan</h3>
                <Badge variant="success">Active</Badge>
              </div>
              <p className="text-muted-foreground mt-1">$299/month · 1 cloud account · 14-day free trial</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Change Plan</Button>
              <Button variant="destructive">Cancel</Button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-2xl font-bold text-emerald-500">$299</p>
              <p className="text-sm text-muted-foreground">Monthly charge</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-2xl font-bold">14 days</p>
              <p className="text-sm text-muted-foreground">Trial remaining</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-muted-foreground">Cloud accounts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>Your default payment method</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <CreditCard className="h-8 w-8 text-muted-foreground" />
              <div>
                <p className="font-medium">Visa ending in 4242</p>
                <p className="text-sm text-muted-foreground">Expires 12/26</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
          <CardDescription>View and download past invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{formatDate(invoice.createdAt)}</p>
                    <p className="text-sm text-muted-foreground">{formatCurrency(invoice.amount / 100)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={invoice.status === "paid" ? "success" : "warning"}>
                    {invoice.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
