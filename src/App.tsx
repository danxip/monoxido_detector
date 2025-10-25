import React, { useState, useEffect } from "react";
import { Dashboard } from "./components/Dashboard";
import { History } from "./components/History";
import { Settings } from "./components/Settings";
import { BottomNavigation } from "./components/BottomNavigation";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

interface SensorData {
  co: number;
  temperature: number;
  humidity: number;
  timestamp: Date;
}

interface HistoryData {
  timestamp: string;
  co: number;
  temperature: number;
  humidity: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [notifications, setNotifications] = useState(true);
  const [sensorData, setSensorData] = useState<SensorData>({
    co: 0,
    temperature: 0,
    humidity: 0,
    timestamp: new Date(),
  });

  const [historyData, setHistoryData] = useState<HistoryData[]>([]);

  // Obtener datos del ESP32
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        // ⚠️ Cambia la IP por la de tu ESP32
        const response = await fetch("http://192.168.0.104");
        const json = await response.json();

        const newData: SensorData = {
          co: json.co,
          temperature: json.temperature,
          humidity: json.humidity,
          timestamp: new Date(),
        };

        setSensorData(newData);

        // Guardar histórico
        setHistoryData((prev) => {
          const updated = [
            ...prev,
            {
              timestamp: newData.timestamp.toISOString(),
              co: newData.co,
              temperature: newData.temperature,
              humidity: newData.humidity,
            },
          ];
          return updated.slice(-24); // Últimos 24 registros
        });

        // Notificación si hay peligro
        if (newData.co > 35 && notifications) {
          toast.error("⚠️ DANGER: High CO levels detected!", {
            description: `CO level: ${Math.round(newData.co)} ppm - Ventilate immediately!`,
            duration: 10000,
          });
        }
      } catch (error) {
        console.error("Error fetching data from ESP32:", error);
      }
    }, 5000); // cada 5 segundos

    return () => clearInterval(interval);
  }, [notifications]);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Dashboard sensorData={sensorData} />;
      case "history":
        return <History historyData={historyData} />;
      case "settings":
        return (
          <Settings
            notifications={notifications}
            setNotifications={setNotifications}
          />
        );
      default:
        return <Dashboard sensorData={sensorData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-background border-b border-border px-4 py-3">
        <h1 className="text-center font-semibold">
          Environmental Monitor
        </h1>
      </header>

      {/* Content */}
      <main className="flex-1 pb-20 overflow-auto">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
