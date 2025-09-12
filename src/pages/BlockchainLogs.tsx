import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Search, 
  Download, 
  Shield, 
  Hash, 
  Clock,
  CheckCircle,
  Link,
  Database
} from "lucide-react"

const blockchainLogs = [
  {
    id: 1,
    hash: "0x4a7b2c8d9e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b",
    timestamp: "2024-01-15 14:30:22 UTC",
    action: "Threat Signature Update",
    details: "Updated malware signature database with 247 new signatures",
    operator: "System Automation",
    previousHash: "0x3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b",
    blockNumber: 150234,
    verified: true
  },
  {
    id: 2,
    hash: "0x3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b",
    timestamp: "2024-01-15 14:15:10 UTC",
    action: "Security Policy Change",
    details: "Modified firewall rules to block traffic from suspicious IP ranges",
    operator: "Sarah Chen (Admin)",
    previousHash: "0x2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c",
    blockNumber: 150233,
    verified: true
  },
  {
    id: 3,
    hash: "0x2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c",
    timestamp: "2024-01-15 13:45:33 UTC",
    action: "Incident Response Action",
    details: "Isolated compromised endpoint 192.168.1.45 and initiated cleanup",
    operator: "Mike Rodriguez (Analyst)",
    previousHash: "0x1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d",
    blockNumber: 150232,
    verified: true
  },
  {
    id: 4,
    hash: "0x1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d",
    timestamp: "2024-01-15 12:30:15 UTC",
    action: "User Access Grant",
    details: "Granted security analyst access to Lisa Wang for incident investigation",
    operator: "David Kim (Security Manager)",
    previousHash: "0x9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b",
    blockNumber: 150231,
    verified: true
  },
  {
    id: 5,
    hash: "0x9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b",
    timestamp: "2024-01-15 11:15:44 UTC",
    action: "Threat Intelligence Update",
    details: "Added 89 new IOCs to threat intelligence database",
    operator: "Threat Intel Feed",
    previousHash: "0x8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c",
    blockNumber: 150230,
    verified: true
  },
  {
    id: 6,
    hash: "0x8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c",
    timestamp: "2024-01-15 10:22:18 UTC",
    action: "Configuration Backup",
    details: "Automated backup of all security device configurations",
    operator: "Backup Service",
    previousHash: "0x7c9d2e4f6a8b1c3d5e7f9a2b4c6d8e1f3a5b7c9d2e4f6a8b1c3d5e7f9a2b4c6d",
    blockNumber: 150229,
    verified: true
  }
]

const getActionColor = (action: string) => {
  if (action.includes("Update") || action.includes("Backup")) return "text-primary"
  if (action.includes("Response") || action.includes("Block")) return "text-danger"
  if (action.includes("Grant") || action.includes("Access")) return "text-warning"
  if (action.includes("Policy") || action.includes("Change")) return "text-success"
  return "text-muted-foreground"
}

export default function BlockchainLogs() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Blockchain Security Logs</h1>
          <p className="text-muted-foreground">Immutable audit trail of all security operations and changes</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Chain
          </Button>
        </div>
      </div>

      {/* Blockchain Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Blocks</p>
                <p className="text-2xl font-bold text-primary">150,234</p>
                <p className="text-xs text-primary">Continuously growing</p>
              </div>
              <Database className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Chain Integrity</p>
                <p className="text-2xl font-bold text-success">100%</p>
                <p className="text-xs text-success">All blocks verified</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Today's Entries</p>
                <p className="text-2xl font-bold text-warning">1,456</p>
                <p className="text-xs text-warning">Security operations</p>
              </div>
              <Link className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-danger/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Last Block Time</p>
                <p className="text-2xl font-bold text-danger">15:32</p>
                <p className="text-xs text-danger">2 minutes ago</p>
              </div>
              <Clock className="h-8 w-8 text-danger" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Search Blockchain</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by hash, block number, action, or operator..."
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Log Entries */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Recent Blockchain Entries</span>
            <Badge variant="outline" className="text-xs">
              Last 24 hours
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-4">
              {blockchainLogs.map((log, index) => (
                <div key={log.id} className="relative">
                  {/* Connection Line */}
                  {index < blockchainLogs.length - 1 && (
                    <div className="absolute left-6 top-12 h-16 w-0.5 bg-border" />
                  )}
                  
                  <div className="flex items-start space-x-4 p-4 rounded-lg border border-dashed border-muted hover:border-solid hover:bg-muted/30 transition-all">
                    {/* Block Icon */}
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 space-y-3">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className="text-xs">
                            Block #{log.blockNumber}
                          </Badge>
                          <span className={`text-sm font-medium ${getActionColor(log.action)}`}>
                            {log.action}
                          </span>
                          <CheckCircle className="h-4 w-4 text-success" />
                        </div>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{log.timestamp}</span>
                        </div>
                      </div>
                      
                      {/* Details */}
                      <p className="text-sm text-muted-foreground">{log.details}</p>
                      
                      {/* Hash and Operator */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-xs">
                          <Hash className="h-3 w-3" />
                          <span className="font-mono text-muted-foreground">Hash:</span>
                          <span className="font-mono text-primary truncate max-w-md">
                            {log.hash}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <Link className="h-3 w-3" />
                          <span className="font-mono text-muted-foreground">Previous:</span>
                          <span className="font-mono text-muted-foreground truncate max-w-md">
                            {log.previousHash}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Operator: {log.operator}</span>
                          <Badge variant={log.verified ? "default" : "destructive"} className="text-xs">
                            {log.verified ? "Verified" : "Pending"}
                          </Badge>
                        </div>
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