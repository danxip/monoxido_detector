import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Bell, Smartphone, Wifi, Shield, Info, Settings as SettingsIcon } from 'lucide-react';

interface SettingsProps {
  notifications: boolean;
  setNotifications: (enabled: boolean) => void;
}

export function Settings({ notifications, setNotifications }: SettingsProps) {
  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h2>Settings</h2>
        <p className="text-sm text-muted-foreground">Configure your monitoring preferences</p>
      </div>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Danger Alerts</div>
              <div className="text-sm text-muted-foreground">Get notified when CO levels are dangerous</div>
            </div>
            <Switch 
              checked={notifications} 
              onCheckedChange={setNotifications}
            />
          </div>
        </CardContent>
      </Card>

      {/* Safety Thresholds */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="size-5" />
            Safety Thresholds
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Safe Level</span>
              <Badge className="bg-green-500 text-white">0-9 ppm</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Caution Level</span>
              <Badge className="bg-yellow-500 text-white">10-35 ppm</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Danger Level</span>
              <Badge className="bg-red-500 text-white">36+ ppm</Badge>
            </div>
          </div>
          <Separator />
          <div className="text-sm text-muted-foreground">
            These thresholds are based on WHO and EPA guidelines for carbon monoxide exposure.
          </div>
        </CardContent>
      </Card>

      {/* Device Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="size-5" />
            Device Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Wifi className="size-4 text-green-500" />
              <span>Connection</span>
            </div>
            <Badge className="bg-green-500 text-white">Connected</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span>Last Sync</span>
            <span className="text-sm text-muted-foreground">Just now</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Battery Level</span>
            <Badge className="bg-green-500 text-white">85%</Badge>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="size-5" />
            About
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>App Version</span>
            <span className="text-sm text-muted-foreground">1.0.0</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Sensor Model</span>
            <span className="text-sm text-muted-foreground">CO-Monitor Pro</span>
          </div>
          <Separator />
          <div className="text-sm text-muted-foreground">
            This app monitors environmental conditions for safety and health. 
            In case of emergency, always follow proper safety protocols and contact emergency services if needed.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}