"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText, Plus, FileDown } from "lucide-react";

const reports = [
  { id: "1", title: "Monthly Cost Optimization Report", periodStart: new Date("2024-01-01"), periodEnd: new Date("2024-01-31"), totalSpend: 45230.00, totalWaste: 12450.00, wastePercent: 27.5, savings: 8715.00, createdAt: new Date() },
  { id: "2", title: "Weekly Waste Summary", periodStart: new Date("2024-01-22"), periodEnd: new Date("2024-01-28"), totalSpend: 11200.00, totalWaste: 3100.00, wastePercent: 27.7, savings: 2170.00, createdAt: new Date(Date.now() - 86400000 * 7) },
  { id: "3", title: "Q4 2023 Cost Analysis", periodStart: new Date("2023-10-01"), periodEnd: new Date("2023-12-31"), totalSpend: 135690.00, totalWaste: 37200.00, wastePercent: 27.4, savings: 26040.00, createdAt: new Date(Date.now() - 86400000 * 30) },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground">View and export cost optimization reports</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Generate Report
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Waste This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-500">{formatCurrency(12450)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Savings Realized</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-emerald-500">{formatCurrency(8715)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Waste %</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-500">27.5%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Report History</CardTitle>
          <CardDescription>All generated reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{report.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(report.periodStart)} - {formatDate(report.periodEnd)} · {formatDate(report.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Waste</p>
                    <p className="font-medium text-red-500">{formatCurrency(report.totalWaste)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Savings</p>
                    <p className="font-medium text-emerald-500">{formatCurrency(report.savings)}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <FileDown className="mr-2 h-4 w-4" /> PDF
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
