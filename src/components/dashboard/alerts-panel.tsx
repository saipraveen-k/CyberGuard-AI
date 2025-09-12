import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertTriangle, X, Bell } from "lucide-react"

const alerts = [
  {
    id: 1,
    priority: "high",
    title: "High CPU Usage",
    description: "Server load has exceeded 85% for 10 minutes",
    time: "5 min ago",
  },
  {
    id: 2,
    priority: "medium",
    title: "Low Disk Space",
    description: "Storage is at 78% capacity",
    time: "15 min ago",
  },
  {
    id: 3,
    priority: "low",
    title: "Backup Reminder",
    description: "Weekly backup scheduled in 2 hours",
    time: "1 hour ago",
  },
]

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high": return "bg-danger text-danger-foreground"
    case "medium": return "bg-warning text-warning-foreground"
    case "low": return "bg-primary text-primary-foreground"
    default: return "bg-muted text-muted-foreground"
  }
}

export function AlertsPanel() {
  return (
    <Card className="dashboard-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>System Alerts</span>
            <Badge variant="destructive" className="h-5 w-5 p-0 text-xs flex items-center justify-center">
              {alerts.length}
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="text-xs">
            Clear All
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg border border-dashed border-muted hover:border-solid hover:bg-muted/30 transition-all">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">{alert.title}</h4>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">{alert.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                    <Badge className={`text-xs ${getPriorityColor(alert.priority)}`}>
                      {alert.priority}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}