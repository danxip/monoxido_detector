import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
  unit: string;
  color: string;
  bgColor: string;
}

export function MetricCard({ icon, title, value, unit, color, bgColor }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className={`flex items-center gap-2 text-sm ${color}`}>
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className={`${bgColor} rounded-lg p-3 text-center`}>
          <div className="text-2xl font-bold">{value}</div>
          <div className="text-sm text-muted-foreground">{unit}</div>
        </div>
      </CardContent>
    </Card>
  );
}