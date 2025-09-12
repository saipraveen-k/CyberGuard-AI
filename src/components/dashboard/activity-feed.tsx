import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Clock, User, DollarSign, AlertTriangle, CheckCircle } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "success",
    title: "Payment processed",
    description: "Invoice #INV-001 paid by Acme Corp",
    amount: "$2,500",
    time: "2 minutes ago",
    icon: DollarSign,
  },
  {
    id: 2,
    type: "warning",
    title: "Server maintenance",
    description: "Scheduled maintenance in 30 minutes",
    time: "5 minutes ago",
    icon: AlertTriangle,
  },
  {
    id: 3,
    type: "default",
    title: "New user registration",
    description: "John Doe created an account",
    time: "12 minutes ago",
    icon: User,
  },
  {
    id: 4,
    type: "success",
    title: "Task completed",
    description: "Project milestone reached",
    time: "1 hour ago",
    icon: CheckCircle,
  },
  {
    id: 5,
    type: "default",
    title: "Data backup",
    description: "Weekly backup completed successfully",
    time: "2 hours ago",
    icon: CheckCircle,
  },
]

const getBadgeVariant = (type: string) => {
  switch (type) {
    case "success": return "default"
    case "warning": return "secondary"
    case "danger": return "destructive"
    default: return "outline"
  }
}

const getIconColor = (type: string) => {
  switch (type) {
    case "success": return "text-success"
    case "warning": return "text-warning"
    case "danger": return "text-danger"
    default: return "text-primary"
  }
}

export function ActivityFeed() {
  return (
    <Card className="dashboard-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span>Recent Activity</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className={`${getIconColor(activity.type)} bg-muted`}>
                    <activity.icon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{activity.title}</p>
                    {activity.amount && (
                      <Badge variant={getBadgeVariant(activity.type)} className="text-xs">
                        {activity.amount}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}