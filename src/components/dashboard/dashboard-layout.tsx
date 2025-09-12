import { DashboardHeader } from "./dashboard-header"
import { KPICard } from "./kpi-card"
import { RevenueChart } from "./charts/revenue-chart"
import { PerformanceChart } from "./charts/performance-chart"
import { ActivityFeed } from "./activity-feed"
import { AlertsPanel } from "./alerts-panel"
import { 
  DollarSign, 
  Users, 
  ShoppingCart, 
  TrendingUp,
  Download,
  FileText,
  Share
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DashboardLayout() {
  return (
    <div className="min-h-screen dashboard-background">
      <DashboardHeader />
      
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Revenue"
            value={892450}
            previousValue={756320}
            icon={DollarSign}
            variant="success"
            prefix="$"
          />
          <KPICard
            title="Active Users"
            value={12856}
            previousValue={11240}
            icon={Users}
            variant="default"
          />
          <KPICard
            title="Orders"
            value={2847}
            previousValue={3120}
            icon={ShoppingCart}
            variant="warning"
          />
          <KPICard
            title="Growth Rate"
            value={18.2}
            previousValue={15.8}
            icon={TrendingUp}
            variant="success"
            suffix="%"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RevenueChart />
          <PerformanceChart />
        </div>

        {/* Secondary Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActivityFeed />
          <AlertsPanel />
        </div>

        {/* Footer Actions */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Export & Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="hover-lift">
                <Download className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
              <Button variant="outline" className="hover-lift">
                <FileText className="mr-2 h-4 w-4" />
                Export Excel
              </Button>
              <Button variant="outline" className="hover-lift">
                <Share className="mr-2 h-4 w-4" />
                Share Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}