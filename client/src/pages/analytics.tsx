import { Header } from "@/components/layout/header";
import { ScanAnalyticsChart } from "@/components/charts/scan-analytics-chart";

export default function Analytics() {
  return (
    <div className="h-full flex flex-col">
      <Header 
        title="Analytics" 
        description="Detailed insights into your QR code performance and scan data." 
      />
      
      <main className="flex-1 overflow-auto p-6">
        <ScanAnalyticsChart />
      </main>
    </div>
  );
}
