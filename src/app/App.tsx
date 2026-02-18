import React, { useState } from 'react';
import { Activity, Camera, Clipboard, Lock, AlertTriangle, Shield } from "lucide-react";
import { KPITile } from "./components/KPITile";
import { TopBar } from './components/TopBar';
import { ActivityChart } from './components/ActivityChart';
import { SeverityDonutChart } from './components/SeverityDonutChart';
import { AIChatPanel } from './components/AIChatPanel';

import { EventSummaryTable } from './components/EventSummaryTable';
import { DrillDownModal } from './components/DrillDownModal';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';
import FilterPanel from './components/FilterPanel';

export default function App() {
  const [chatContext, setChatContext] = useState<string>('');
  const [drillDownData, setDrillDownData] = useState<any>(null);
  const [timeRange, setTimeRange] = useState<string>('24h');

  // Handles KPI tile click to show details in modal
  const handleKPIClick = (title: string, value: number) => {
    setChatContext(`Analyzing ${title}: ${value} events`);
    const mockDrillDown = {
      title: title,
      summary: {
        total: value.toString(),
        change: '+12.5%',
        timeRange: '24h'
      },
      detailsByUser: [],
      recentEvents: [], // Always provide recentEvents to prevent modal errors
    };
    setDrillDownData(mockDrillDown);
  };
  const [showSeverityChart, setShowSeverityChart] = useState(false);

  const handleAlertClick = () => {
    toast.warning('Active Alerts', {
      description: '5 high-priority alerts require attention'
    });
  };

  const handleChartClick = (data: any) => {
    if (data) {
      setChatContext(`Chart data selected: ${JSON.stringify(data.activePayload?.[0]?.payload || data)}`);
      toast.info('Data Point Selected', {
        description: 'AI context updated with selected data'
      });
    }
  };

  const handleChatQuery = () => {
    setShowSeverityChart(true);
  };

  const handleEventClick = (event: any) => {
    setChatContext(`Event ${event.id}: ${event.action} by ${event.user}`);
    toast.info('Event Details', {
      description: `${event.action} - Severity: ${event.severity}`
    });
  };

  return (
    <div className="h-screen w-full bg-background flex flex-col overflow-hidden">
      {/* Top Bar */}
      <TopBar alertCount={5} onAlertClick={handleAlertClick} timeRange={timeRange} setTimeRange={setTimeRange} />

      {/* Main Content - No Scroll Layout */}
      <div className="flex-1 p-5 flex flex-col gap-4 overflow-auto">
        {/* Filters Section */}
        <div className="mb-4">
          <FilterPanel />
        </div>
        {/* KPI Cards - 6 in a row */}
        <div className="grid grid-cols-6 gap-4 shrink-0 mb-6">
          <KPITile
            title="Total Event"
            value="24,567"
            icon={Activity}
            onClick={() => handleKPIClick('Total Event', 24567)}
          />
          <KPITile
            title="Screen Capture"
            value="1,243"
            icon={Camera}
            onClick={() => handleKPIClick('Screen Capture', 1243)}
          />
          <KPITile
            title="Clipboard Activity"
            value="8,756"
            icon={Clipboard}
            onClick={() => handleKPIClick('Clipboard Activity', 8756)}
          />
          <KPITile
            title="User Session"
            value="3,456"
            icon={Lock}
            onClick={() => handleKPIClick('User Session', 3456)}
          />
          <KPITile
            title="Policy Violation"
            value="47"
            icon={AlertTriangle}
            isAlert
            onClick={() => handleKPIClick('Policy Violation', 47)}
          />
          <KPITile
            title="Anomaly Detection"
            value="12"
            icon={Shield}
            isAlert
            onClick={() => handleKPIClick('Anomaly Detection', 12)}
          />
        </div>

        {/* Middle Section - Charts & AI Chat */}
        <div className="grid grid-cols-2 gap-4 shrink-0 min-h-[340px]">
          {/* Left: Charts */}
          <div className="flex flex-col gap-4">
            <div className="flex-1">
              <ActivityChart onPointClick={handleChartClick} />
            </div>
            {showSeverityChart && (
              <div className="flex-1">
                <SeverityDonutChart onClick={handleChartClick} />
              </div>
            )}
          </div>

          {/* Right: AI Chat */}
          <div>
            <AIChatPanel context={chatContext} onQuery={handleChatQuery} />
          </div>
        </div>

        {/* Bottom Section - Event Table */}
        <div className="shrink-0">
          <EventSummaryTable onEventClick={handleEventClick} />
        </div>
      </div>

      {/* Drill-Down Modal */}
      {drillDownData && (
        <DrillDownModal
          data={drillDownData}
          onClose={() => setDrillDownData(null)}
        />
      )}

      <Toaster />
    </div>
  );
}