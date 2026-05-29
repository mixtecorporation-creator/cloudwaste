"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell, Plus, MessageSquare, Mail } from "lucide-react";

const alertChannels = [
  { id: "1", type: "EMAIL", enabled: true, channel: "Email", description: "Weekly summary every Monday 9AM", webhookUrl: null },
  { id: "2", type: "SLACK", enabled: false, channel: "Slack", description: "Daily waste digest", webhookUrl: "https://hooks.slack.com/services/..." },
];

const customAlerts = [
  { id: "1", type: "SPEND_THRESHOLD", enabled: true, threshold: 50000, description: "Monthly spend exceeded $50,000" },
  { id: "2", type: "WASTE_THRESHOLD", enabled: true, threshold: 5000, description: "New waste detected >$5,000" },
  { id: "3", type: "RI_EXPIRY", enabled: false, threshold: null, description: "Reserved instances expiring in 30 days" },
];

export default function AlertsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Alerts</h1>
          <p className="text-muted-foreground">Configure notification channels and alert rules</p>
        </div>
      </div>

      {/* Channels */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>Configure how you receive alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {alertChannels.map((channel) => (
            <div key={channel.id} className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  {channel.type === "EMAIL" ? <Mail className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
                </div>
                <div>
                  <p className="font-medium">{channel.channel}</p>
                  <p className="text-sm text-muted-foreground">{channel.description}</p>
                </div>
              </div>
              <Switch checked={channel.enabled} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Custom Alerts */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Custom Alert Rules</CardTitle>
            <CardDescription>Set thresholds for automatic notifications</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="mr-2 h-4 w-4" /> Add Rule
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {customAlerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <p className="font-medium">{alert.description}</p>
                </div>
                {alert.threshold && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Threshold: ${alert.threshold.toLocaleString()}
                  </p>
                )}
              </div>
              <Switch checked={alert.enabled} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
