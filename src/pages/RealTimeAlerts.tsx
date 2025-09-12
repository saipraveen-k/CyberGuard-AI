import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  AlertTriangle, 
  Filter, 
  Search, 
  Eye, 
  Ban, 
  CheckCircle,
  Clock,
  MapPin,
  Shield
} from "lucide-react"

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
  },
  {
    id: 4,
    title: "Unauthorized Access Attempt",
    description: "Login from unrecognized device and location",
    severity: "high",
    source: "172.16.0.34",
    location: "Admin Portal",
    time: "18 minutes ago",
    category: "Access Control",
    status: "blocked"
  },
  {
    id: 5,
    title: "Phishing Email Campaign",
    description: "Mass phishing attempt targeting employees",
    severity: "medium",
    source: "Multiple Sources",
    location: "Email Gateway",
    time: "32 minutes ago",
    category: "Email Security",
    status: "contained"
  },
  {
    id: 6,
    title: "DDoS Attack Mitigation",
    description: "Distributed denial of service attack blocked",
    severity: "high",
    source: "Multiple IPs",
    location: "Edge Network",
    time: "45 minutes ago",
    category: "DDoS",
    status: "mitigated"
  }
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "critical": return "bg-critical text-critical-foreground border-critical"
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

export default function RealTimeAlerts() {
  const [filterSeverity, setFilterSeverity] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = filterSeverity === "all" || alert.severity === filterSeverity
    const matchesCategory = filterCategory === "all" || alert.category === filterCategory
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSeverity && matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Real-Time Security Alerts</h1>
          <p className="text-muted-foreground">Monitor and respond to active threats</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="destructive" className="animate-pulse">
            {filteredAlerts.length} Active Alerts
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters & Search</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Malware">Malware</SelectItem>
                <SelectItem value="Authentication">Authentication</SelectItem>
                <SelectItem value="Network">Network</SelectItem>
                <SelectItem value="Access Control">Access Control</SelectItem>
                <SelectItem value="Email Security">Email Security</SelectItem>
                <SelectItem value="DDoS">DDoS</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle>Active Security Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <div key={alert.id} className="p-4 rounded-lg border border-dashed border-muted hover:border-solid hover:bg-muted/30 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {alert.category}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Ban className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">{alert.title}</h3>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Shield className="h-3 w-3" />
                          <span>Source: {alert.source}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{alert.location}</span>
                        </span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`font-medium ${getStatusColor(alert.status)}`}>
                          Status: {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                        </span>
                        <span className="flex items-center space-x-1 text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{alert.time}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}