import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { AlertTriangle, Thermometer, Droplets, Wind } from 'lucide-react';
import { COGauge } from './COGauge';
import { MetricCard } from './MetricCard';

interface SensorData {
  co: number;
  temperature: number;
  humidity: number;
  timestamp: Date;
}

interface DashboardProps {
  sensorData: SensorData;
}

export function Dashboard({ sensorData }: DashboardProps) {
  const getCOStatus = (coLevel: number) => {
    if (coLevel <= 9) return { status: 'safe', color: 'bg-green-500', text: 'Safe' };
    if (coLevel <= 35) return { status: 'moderate', color: 'bg-yellow-500', text: 'Caution' };
    return { status: 'dangerous', color: 'bg-red-500', text: 'Danger' };
  };

  const coStatus = getCOStatus(sensorData.co);
  const isDangerous = coStatus.status === 'dangerous';

  return (
    <div className="p-4 space-y-6">
      {/* Danger Alert */}
      {isDangerous && (
        <Alert className="border-red-500 bg-red-50">
          <AlertTriangle className="size-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>DANGER:</strong> Carbon monoxide levels are critically high! Ventilate immediately and seek fresh air.
          </AlertDescription>
        </Alert>
      )}

      {/* CO Level - Primary Card */}
      <Card className="border-2">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Wind className="size-5" />
              Carbon Monoxide
            </CardTitle>
            <Badge 
              className={`${coStatus.color} text-white border-none`}
            >
              {coStatus.text}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <COGauge value={sensorData.co} maxValue={100} status={coStatus.status} />
          <div className="text-center mt-4">
            <div className="text-3xl font-bold">{sensorData.co}</div>
            <div className="text-sm text-muted-foreground">ppm (parts per million)</div>
          </div>
        </CardContent>
      </Card>

      {/* Temperature and Humidity Cards */}
      <div className="grid grid-cols-2 gap-4">
        <MetricCard
          icon={<Thermometer className="size-5" />}
          title="Temperature"
          value={sensorData.temperature}
          unit="°C"
          color="text-blue-600"
          bgColor="bg-blue-50"
        />
        <MetricCard
          icon={<Droplets className="size-5" />}
          title="Humidity"
          value={sensorData.humidity}
          unit="%"
          color="text-cyan-600"
          bgColor="bg-cyan-50"
        />
      </div>

      {/* Last Updated */}
      <div className="text-center text-sm text-muted-foreground">
        Last updated: {sensorData.timestamp.toLocaleTimeString()}
      </div>
    </div>
  );
}