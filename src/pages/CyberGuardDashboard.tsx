import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  AlertTriangle, 
  Shield, 
  Brain, 
  Clock, 
  MapPin, 
  Ban, 
  Eye, 
  CheckCircle,
  Activity,
  TrendingUp,
  BarChart3,
  PieChart,
  Hash,
  User,
  Settings,
  LogOut,
  Search,
  Filter,
  Zap,
  ShieldOff,
  Bell,
  Globe
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, BarChart, Bar } from "recharts"

// Real-time alerts data
const alerts = [
  {
    id: 1,
    title: "Critical Malware Detection",
    description: "Advanced persistent threat detected on endpoint",
    severity: "critical",
    source: "192.168.1.45",
    location: "Development Network",
    time: "2 minutes ago",
    category: "Malware",
    status: "active"
  },
  {
    id: 2,
    title: "Brute Force Attack Detected",
    description: "Multiple failed login attempts from external IP",
    severity: "high",
    source: "203.12.44.89",
    location: "Web Server",
    time: "5 minutes ago",
    category: "Authentication",
    status: "investigating"
  },
  {
    id: 3,
    title: "Suspicious Network Traffic",
    description: "Unusual data transfer patterns detected",
    severity: "medium",
    source: "10.0.1.123",
    location: "Internal Network",
    time: "12 minutes ago",
    category: "Network",
    status: "monitoring"
  }
]

// Incident timeline data
const incidents = [
  {
    id: 1,
    time: "10:02 AM",
    title: "Anomaly detected",
    description: "Suspicious login from Russia",
    type: "Detection",
    severity: "high"
  },
  {
    id: 2,
    time: "10:03 AM", 
    title: "Response executed",
    description: "User session terminated",
    type: "Response",
    severity: "medium"
  },
  {
    id: 3,
    time: "10:04 AM",
    title: "Incident logged",
    description: "Incident log stored on Blockchain",
    type: "Audit",
    severity: "low"
  },
  {
    id: 4,
    time: "09:45 AM",
    title: "DDoS Attack Blocked",
    description: "Distributed denial of service attack mitigated",
    type: "Mitigation",
    severity: "critical"
  }
]

// Blockchain audit logs
const blockchainLogs = [
  {
    id: "INC-001",
    timestamp: "2024-01-15 10:04:23",
    action: "Incident Created",
    hash: "0x1a2b3c4d5e6f7890abcdef1234567890",
    verified: true
  },
  {
    id: "INC-002", 
    timestamp: "2024-01-15 09:52:10",
    action: "IP Blocked",
    hash: "0x9876543210abcdef1234567890fedcba",
    verified: true
  },
  {
    id: "INC-003",
    timestamp: "2024-01-15 09:45:33",
    action: "System Isolated",
    hash: "0xabcdef1234567890fedcba0987654321",
    verified: true
  }
]

// Analytics data
const attackTrendsData = [
  { name: 'Mon', attacks: 12 },
  { name: 'Tue', attacks: 19 },
  { name: 'Wed', attacks: 8 },
  { name: 'Thu', attacks: 27 },
  { name: 'Fri', attacks: 15 },
  { name: 'Sat', attacks: 22 },
  { name: 'Sun', attacks: 9 }
]

const attackTypesData = [
  { name: 'Malware', value: 35, color: '#ef4444' },
  { name: 'Phishing', value: 28, color: '#f97316' },
  { name: 'DDoS', value: 20, color: '#eab308' },
  { name: 'Brute Force', value: 17, color: '#22c55e' }
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "critical": return "bg-critical text-critical-foreground border-critical animate-pulse"
    case "high": return "bg-danger text-danger-foreground border-danger"
    case "medium": return "bg-warning text-warning-foreground border-warning"
    case "low": return "bg-success text-success-foreground border-success"
    default: return "bg-muted text-muted-foreground border-muted"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "active": return "text-danger"
    case "investigating": return "text-warning"
    case "monitoring": return "text-primary"
    case "blocked": case "contained": case "mitigated": return "text-success"
    default: return "text-muted-foreground"
  }
}

export default function CyberGuardDashboard() {
  const [selectedAlert, setSelectedAlert] = useState(alerts[0])
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("today")

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* Top Bar with User Access Panel */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            CyberGuard AI Dashboard
          </h1>
        </div>
        
        {/* User Access Panel */}
        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <div className="text-left">
                  <div className="text-sm font-medium">John Doe</div>
                  <div className="text-xs text-muted-foreground">Security Admin</div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-danger">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <Card className="dashboard-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search incidents, IPs, threats..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Response Playbooks Shortcuts */}
      <Card className="dashboard-card border-warning/20 bg-gradient-to-r from-warning/5 to-success/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-warning">
            <Zap className="h-5 w-5" />
            <span>Quick Response Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Button variant="destructive" className="flex items-center space-x-2">
              <Ban className="h-4 w-4" />
              <span>Block IP</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 border-warning text-warning hover:bg-warning hover:text-warning-foreground">
              <ShieldOff className="h-4 w-4" />
              <span>Isolate Host</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Bell className="h-4 w-4" />
              <span>Notify Team</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 border-success text-success hover:bg-success hover:text-success-foreground">
              <CheckCircle className="h-4 w-4" />
              <span>Mark Resolved</span>
            </Button>
          </div>
        </CardContent>
      </Card>
      {/* Real-Time Alerts - Top Panel */}
      <Card className="border-danger/20 bg-gradient-to-r from-danger/5 to-warning/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-danger">
            <AlertTriangle className="h-5 w-5 animate-pulse" />
            <span>Live Threat Alerts</span>
            <Badge variant="destructive" className="animate-pulse">
              {alerts.length} Active
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-40">
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className="flex items-center justify-between p-3 rounded-lg border border-dashed border-muted hover:border-solid hover:bg-muted/30 transition-all cursor-pointer"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <h4 className="text-sm font-medium">{alert.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{alert.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="h-8">
                      <Ban className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8">
                      <Shield className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Threat Map (Optional) */}
      <Card className="dashboard-card border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-primary">
            <Globe className="h-5 w-5" />
            <span>Global Threat Map</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-48 bg-muted/30 rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-danger/10" />
            {/* Simulated threat indicators */}
            <div className="absolute top-8 left-12 w-3 h-3 bg-danger rounded-full animate-pulse" title="Attack from Russia" />
            <div className="absolute top-16 left-24 w-2 h-2 bg-warning rounded-full animate-pulse" title="Suspicious activity from China" />
            <div className="absolute top-12 right-20 w-2 h-2 bg-danger rounded-full animate-pulse" title="Malware from North Korea" />
            <div className="absolute bottom-16 left-16 w-2 h-2 bg-warning rounded-full animate-pulse" title="Phishing from Iran" />
            
            {/* Map overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Real-time Attack Origins</p>
                <p className="text-xs">🔴 Critical • 🟡 Medium</p>
              </div>
            </div>
          </div>
          
          {/* Threat summary */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-lg font-bold text-danger">12</div>
              <div className="text-xs text-muted-foreground">Active Threats</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-warning">8</div>
              <div className="text-xs text-muted-foreground">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-success">45</div>
              <div className="text-xs text-muted-foreground">Blocked Today</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Incident Timeline - Center (2 columns) */}
        <div className="lg:col-span-2">
          <Card className="dashboard-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Incident Timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-80">
                <div className="space-y-4">
                  {incidents.map((incident) => (
                    <div key={incident.id} className="flex items-start space-x-3 p-3 rounded-lg border border-dashed border-muted hover:border-solid hover:bg-muted/30 transition-all">
                      <div className="flex-shrink-0 mt-1">
                        <div className={`w-2 h-2 rounded-full ${
                          incident.severity === 'critical' ? 'bg-critical animate-pulse' :
                          incident.severity === 'high' ? 'bg-danger' :
                          incident.severity === 'medium' ? 'bg-warning' : 'bg-success'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs text-muted-foreground font-mono">[{incident.time}]</span>
                          <Badge variant="outline" className="text-xs">
                            {incident.type}
                          </Badge>
                        </div>
                        <h4 className="text-sm font-medium mb-1">{incident.title}</h4>
                        <p className="text-xs text-muted-foreground">{incident.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* AI/LLM Explanations - Side Panel (1 column) */}
        <div className="lg:col-span-1">
          <Card className="dashboard-card h-full border-primary/20 bg-gradient-to-b from-primary/5 to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-primary">
                <Brain className="h-5 w-5" />
                <span>AI Analysis</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50 border border-primary/20">
                  <h4 className="text-sm font-medium mb-2 text-primary">Current Threat Assessment</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    "A brute-force attack was detected on the finance server. The system blocked the attacker's IP automatically. This appears to be part of a coordinated campaign targeting financial systems."
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-muted/50 border border-success/20">
                  <h4 className="text-sm font-medium mb-2 text-success">Recommended Actions</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Monitor related IP ranges</li>
                    <li>• Update firewall rules</li>
                    <li>• Notify security team</li>
                    <li>• Review access logs</li>
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 border border-warning/20">
                  <h4 className="text-sm font-medium mb-2 text-warning">Risk Level</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div className="bg-gradient-to-r from-warning to-danger h-2 rounded-full w-3/4" />
                    </div>
                    <span className="text-xs font-mono">75%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics & Trends - Right Panel (1 column) */}
        <div className="lg:col-span-1">
          <Card className="dashboard-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Analytics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="trends" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="trends" className="text-xs">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Trends
                  </TabsTrigger>
                  <TabsTrigger value="types" className="text-xs">
                    <PieChart className="h-3 w-3 mr-1" />
                    Types
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="trends" className="mt-4">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={attackTrendsData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="name" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--background))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }} 
                        />
                        <Line 
                          type="monotone" 
                          dataKey="attacks" 
                          stroke="hsl(var(--danger))" 
                          strokeWidth={2}
                          dot={{ fill: 'hsl(var(--danger))', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
                
                <TabsContent value="types" className="mt-4">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <RechartsPieChart data={attackTypesData} cx="50%" cy="50%" outerRadius={60}>
                          {attackTypesData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </RechartsPieChart>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--background))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }} 
                        />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {attackTypesData.map((item) => (
                      <div key={item.name} className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Blockchain Audit Log - Bottom Panel */}
      <Card className="dashboard-card border-success/20 bg-gradient-to-r from-success/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-success">
            <Hash className="h-5 w-5" />
            <span>Blockchain Audit Log</span>
            <Badge variant="outline" className="text-success border-success/50">
              Immutable
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-muted">
                  <th className="text-left py-2 text-muted-foreground">Incident ID</th>
                  <th className="text-left py-2 text-muted-foreground">Timestamp</th>
                  <th className="text-left py-2 text-muted-foreground">Action Taken</th>
                  <th className="text-left py-2 text-muted-foreground">Blockchain Hash</th>
                  <th className="text-left py-2 text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {blockchainLogs.map((log) => (
                  <tr key={log.id} className="border-b border-muted/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 font-mono text-primary">{log.id}</td>
                    <td className="py-3 text-muted-foreground font-mono text-xs">{log.timestamp}</td>
                    <td className="py-3">{log.action}</td>
                    <td className="py-3 font-mono text-xs text-success">{log.hash}</td>
                    <td className="py-3">
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-success text-xs">Verified</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}