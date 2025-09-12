import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  AlertTriangle, 
  Shield, 
  Activity, 
  TrendingUp, 
  Eye,
  Clock,
  ExternalLink
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const networkTrafficData = [
  { time: '00:00', normal: 120, suspicious: 5, blocked: 2 },
  { time: '04:00', normal: 95, suspicious: 8, blocked: 3 },
  { time: '08:00', normal: 180, suspicious: 12, blocked: 7 },
  { time: '12:00', normal: 220, suspicious: 15, blocked: 9 },
  { time: '16:00', normal: 250, suspicious: 18, blocked: 12 },
  { time: '20:00', normal: 180, suspicious: 10, blocked: 5 },
]

const recentIncidents = [
  {
    id: 1,
    type: "Malware Detection",
    severity: "high",
    source: "192.168.1.45",
    time: "2 minutes ago",
    status: "Investigating"
  },
  {
    id: 2,
    type: "Brute Force Attack",
    severity: "medium",
    source: "203.12.44.89",
    time: "15 minutes ago",
    status: "Blocked"
  },
  {
    id: 3,
    type: "Suspicious Login",
    severity: "low",
    source: "10.0.1.123",
    time: "32 minutes ago",
    status: "Monitoring"
  },
  {
    id: 4,
    type: "DDoS Attempt",
    severity: "critical",
    source: "Multiple IPs",
    time: "1 hour ago",
    status: "Mitigated"
  },
  {
    id: 5,
    type: "Data Exfiltration",
    severity: "high",
    source: "172.16.0.34",
    time: "2 hours ago",
    status: "Contained"
  }
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "critical": return "bg-critical text-critical-foreground"
    case "high": return "bg-danger text-danger-foreground"
    case "medium": return "bg-warning text-warning-foreground"
    case "low": return "bg-success text-success-foreground"
    default: return "bg-muted text-muted-foreground"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Blocked": case "Mitigated": case "Contained": return "text-success"
    case "Investigating": case "Monitoring": return "text-warning"
    default: return "text-muted-foreground"
  }
}

export default function Overview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Security Overview</h1>
        <p className="text-muted-foreground">Real-time cybersecurity monitoring and threat intelligence</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="dashboard-card border-danger/20 bg-gradient-to-br from-danger/5 to-danger/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-danger">23</span>
                  <Badge variant="destructive" className="text-xs">+5</Badge>
                </div>
                <p className="text-xs text-danger mt-1">7 Critical, 16 Medium</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-danger" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-success/20 bg-gradient-to-br from-success/5 to-success/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Health</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-success">98.7%</span>
                </div>
                <p className="text-xs text-success mt-1">All systems operational</p>
              </div>
              <Shield className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-warning/20 bg-gradient-to-br from-warning/5 to-warning/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Threats Blocked</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-warning">1,247</span>
                  <Badge variant="secondary" className="text-xs">Today</Badge>
                </div>
                <p className="text-xs text-warning mt-1">+12% from yesterday</p>
              </div>
              <Eye className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Response Time</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-primary">2.3s</span>
                </div>
                <p className="text-xs text-primary mt-1">Average detection time</p>
              </div>
              <Activity className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Network Traffic Chart */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Network Traffic Analysis</span>
              <Button variant="ghost" size="sm">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={networkTrafficData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="time" className="text-muted-foreground" tick={{ fontSize: 12 }} />
                <YAxis className="text-muted-foreground" tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="normal" stroke="hsl(var(--success))" strokeWidth={2} name="Normal Traffic" />
                <Line type="monotone" dataKey="suspicious" stroke="hsl(var(--warning))" strokeWidth={2} name="Suspicious" />
                <Line type="monotone" dataKey="blocked" stroke="hsl(var(--danger))" strokeWidth={2} name="Blocked" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Incidents */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Security Incidents</span>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentIncidents.map((incident) => (
                <div key={incident.id} className="flex items-center justify-between p-3 rounded-lg border border-dashed border-muted hover:border-solid hover:bg-muted/30 transition-all">
                  <div className="flex items-center space-x-3">
                    <Badge className={`text-xs ${getSeverityColor(incident.severity)}`}>
                      {incident.severity.toUpperCase()}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">{incident.type}</p>
                      <p className="text-xs text-muted-foreground">{incident.source}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-medium ${getStatusColor(incident.status)}`}>
                      {incident.status}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {incident.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}