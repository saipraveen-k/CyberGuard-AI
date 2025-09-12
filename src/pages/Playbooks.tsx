import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  Play, 
  Pause, 
  Settings, 
  BookOpen, 
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle,
  Ban,
  Shield,
  Eye,
  Users
} from "lucide-react"

const playbooks = [
  {
    id: 1,
    name: "Malware Incident Response",
    description: "Automated response to malware detection including isolation and analysis",
    status: "active",
    lastRun: "2 minutes ago",
    successRate: 94,
    totalRuns: 247,
    avgExecutionTime: "45s",
    triggers: ["Malware Detection", "Suspicious File", "Endpoint Alert"],
    actions: [
      "Isolate affected endpoint",
      "Quarantine malicious files",
      "Update threat signatures",
      "Notify security team",
      "Generate incident report"
    ]
  },
  {
    id: 2,
    name: "Brute Force Attack Mitigation",
    description: "Block IPs and accounts after multiple failed login attempts",
    status: "active",
    lastRun: "15 minutes ago",
    successRate: 98,
    totalRuns: 156,
    avgExecutionTime: "12s",
    triggers: ["Failed Login Threshold", "Brute Force Pattern"],
    actions: [
      "Block source IP address",
      "Disable compromised account",
      "Alert system administrators",
      "Log security event",
      "Update firewall rules"
    ]
  },
  {
    id: 3,
    name: "DDoS Protection Protocol",
    description: "Activate protection measures during volumetric attacks",
    status: "standby",
    lastRun: "2 hours ago",
    successRate: 89,
    totalRuns: 23,
    avgExecutionTime: "2m 15s",
    triggers: ["Traffic Spike", "DDoS Pattern", "Service Degradation"],
    actions: [
      "Enable rate limiting",
      "Activate CDN protection",
      "Block attack vectors",
      "Scale infrastructure",
      "Notify operations team"
    ]
  },
  {
    id: 4,
    name: "Data Exfiltration Prevention",
    description: "Respond to suspicious data transfer activities",
    status: "active",
    lastRun: "1 hour ago",
    successRate: 91,
    totalRuns: 67,
    avgExecutionTime: "1m 30s",
    triggers: ["Large Data Transfer", "Unusual Access Pattern", "DLP Alert"],
    actions: [
      "Block data transfer",
      "Quarantine affected systems",
      "Preserve forensic evidence",
      "Escalate to incident team",
      "Review access permissions"
    ]
  },
  {
    id: 5,
    name: "Phishing Response Automation",
    description: "Handle phishing attempts and protect users",
    status: "active",
    lastRun: "30 minutes ago",
    successRate: 96,
    totalRuns: 189,
    avgExecutionTime: "35s",
    triggers: ["Phishing Email", "Suspicious Link", "User Report"],
    actions: [
      "Quarantine phishing emails",
      "Block malicious URLs",
      "Warn affected users",
      "Update email filters",
      "Analyze attack patterns"
    ]
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "active": return "text-success"
    case "standby": return "text-warning"
    case "disabled": return "text-muted-foreground"
    default: return "text-muted-foreground"
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active": return "default"
    case "standby": return "secondary"
    case "disabled": return "outline"
    default: return "outline"
  }
}

export default function Playbooks() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Security Playbooks</h1>
          <p className="text-muted-foreground">Automated incident response and threat mitigation</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Manage Playbooks
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Playbooks</p>
                <p className="text-2xl font-bold text-success">4</p>
                <p className="text-xs text-success">Out of 5 total</p>
              </div>
              <Play className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Executions Today</p>
                <p className="text-2xl font-bold text-primary">47</p>
                <p className="text-xs text-primary">Automated responses</p>
              </div>
              <Zap className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Response Time</p>
                <p className="text-2xl font-bold text-warning">52s</p>
                <p className="text-xs text-warning">Faster than manual</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-danger/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold text-danger">94%</p>
                <p className="text-xs text-danger">Overall effectiveness</p>
              </div>
              <CheckCircle className="h-8 w-8 text-danger" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Playbooks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {playbooks.map((playbook) => (
          <Card key={playbook.id} className="dashboard-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{playbook.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{playbook.description}</p>
                  </div>
                </div>
                <Badge variant={getStatusBadge(playbook.status)} className="text-xs">
                  {playbook.status.toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Statistics */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">{playbook.successRate}%</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-warning">{playbook.totalRuns}</p>
                  <p className="text-xs text-muted-foreground">Total Runs</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-success">{playbook.avgExecutionTime}</p>
                  <p className="text-xs text-muted-foreground">Avg Time</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Performance</span>
                  <span>{playbook.successRate}%</span>
                </div>
                <Progress value={playbook.successRate} className="h-2" />
              </div>

              {/* Triggers */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Triggers</h4>
                <div className="flex flex-wrap gap-1">
                  {playbook.triggers.map((trigger, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {trigger}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Automated Actions</h4>
                <div className="space-y-1">
                  {playbook.actions.slice(0, 3).map((action, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-3 w-3 text-success" />
                      <span className="text-muted-foreground">{action}</span>
                    </div>
                  ))}
                  {playbook.actions.length > 3 && (
                    <p className="text-xs text-muted-foreground">
                      +{playbook.actions.length - 3} more actions
                    </p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-dashboard-border">
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>Last run: {playbook.lastRun}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                  {playbook.status === "active" ? (
                    <Button variant="ghost" size="sm">
                      <Pause className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button variant="ghost" size="sm">
                      <Play className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}