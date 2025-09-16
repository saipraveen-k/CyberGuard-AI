import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Calendar,
  Clock,
  User,
  AlertTriangle
} from "lucide-react"

const incidents = [
  {
    id: "INC-2024-001",
    title: "Advanced Persistent Threat Detection",
    type: "Malware",
    severity: "critical",
    status: "Resolved",
    assignee: "Sarah Chen",
    reportedBy: "System Alert",
    createdAt: "2024-01-15 14:30:22",
    resolvedAt: "2024-01-15 16:45:10",
    description: "APT group infiltration attempt blocked by endpoint protection",
    affectedSystems: ["Web Server 01", "Database 03"],
    responseActions: "Isolated endpoints, updated signatures, performed forensic analysis"
  },
  {
    id: "INC-2024-002",
    title: "Brute Force Attack on Admin Portal",
    type: "Authentication",
    severity: "high",
    status: "In Progress",
    assignee: "Mike Rodriguez",
    reportedBy: "Network Monitor",
    createdAt: "2024-01-15 09:15:33",
    resolvedAt: null,
    description: "Multiple failed login attempts detected from external IP range",
    affectedSystems: ["Admin Portal"],
    responseActions: "IP blocking implemented, password policy review initiated"
  },
  {
    id: "INC-2024-003",
    title: "Phishing Campaign Targeting HR Department",
    type: "Social Engineering",
    severity: "medium",
    status: "Resolved",
    assignee: "Lisa Wang",
    reportedBy: "Employee Report",
    createdAt: "2024-01-14 11:22:15",
    resolvedAt: "2024-01-14 17:30:45",
    description: "Fraudulent emails requesting credential verification",
    affectedSystems: ["Email Gateway"],
    responseActions: "Email quarantine, user training, domain blacklisting"
  },
  {
    id: "INC-2024-004",
    title: "Suspicious Data Exfiltration Attempt",
    type: "Data Breach",
    severity: "high",
    status: "Under Investigation",
    assignee: "David Kim",
    reportedBy: "DLP System",
    createdAt: "2024-01-13 16:45:12",
    resolvedAt: null,
    description: "Unusual outbound data transfer patterns detected",
    affectedSystems: ["File Server 02", "Workstation 045"],
    responseActions: "Network monitoring enhanced, access review in progress"
  },
  {
    id: "INC-2024-005",
    title: "DDoS Attack Mitigation",
    type: "Network Attack",
    severity: "medium",
    status: "Resolved",
    assignee: "Alex Thompson",
    reportedBy: "Network IDS",
    createdAt: "2024-01-12 20:15:44",
    resolvedAt: "2024-01-12 22:30:18",
    description: "Volumetric DDoS attack targeting public web services",
    affectedSystems: ["Load Balancer", "Web Servers"],
    responseActions: "Traffic filtering activated, CDN protection enabled"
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
    case "Resolved": return "text-success"
    case "In Progress": return "text-warning"
    case "Under Investigation": return "text-primary"
    default: return "text-muted-foreground"
  }
}

export default function IncidentReports() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterSeverity, setFilterSeverity] = useState("all")

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || incident.status === filterStatus
    const matchesSeverity = filterSeverity === "all" || incident.severity === filterSeverity
    return matchesSearch && matchesStatus && matchesSeverity
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Incident Reports</h1>
          <p className="text-muted-foreground">Comprehensive security incident tracking and analysis</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Reports
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Incidents</p>
                <p className="text-2xl font-bold">156</p>
                <p className="text-xs text-muted-foreground">This month</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-danger/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Critical/High</p>
                <p className="text-2xl font-bold text-danger">23</p>
                <p className="text-xs text-danger">Requires attention</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-danger" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                <p className="text-2xl font-bold text-success">142</p>
                <p className="text-xs text-success">91% resolution rate</p>
              </div>
              <Clock className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Response Time</p>
                <p className="text-2xl font-bold text-warning">2.4h</p>
                <p className="text-xs text-warning">Target: &lt; 4h</p>
              </div>
              <User className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Search & Filter</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by ID, title, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Under Investigation">Under Investigation</SelectItem>
              </SelectContent>
            </Select>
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
          </div>
        </CardContent>
      </Card>

      {/* Incidents Table */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle>Security Incidents</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incident ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIncidents.map((incident) => (
                <TableRow key={incident.id} className="hover:bg-muted/30">
                  <TableCell className="font-mono text-sm">{incident.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{incident.title}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-xs">
                        {incident.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {incident.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${getSeverityColor(incident.severity)}`}>
                      {incident.severity.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`text-sm font-medium ${getStatusColor(incident.status)}`}>
                      {incident.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-xs font-medium">
                          {incident.assignee.split(' ').map(name => name[0]).join('')}
                        </span>
                      </div>
                      <span className="text-sm">{incident.assignee}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{incident.createdAt.split(' ')[0]}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{incident.createdAt.split(' ')[1]}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}