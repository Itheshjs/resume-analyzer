import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Application Settings</CardTitle>
          <CardDescription>Manage your account and application preferences here.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Settings page is currently under construction.</p>
          {/* Add setting options here later */}
        </CardContent>
      </Card>
    </div>
  );
}
