import { useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  AlertTriangle,
  BarChart3,
  FileText,
  Database,
  BookOpen,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight,
  Activity
} from "lucide-react"

const navigation = [
  { name: "Overview", href: "/", icon: Home },
  { name: "Real-Time Alerts", href: "/alerts", icon: AlertTriangle, badge: 7 },
  { name: "Threat Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Incident Reports", href: "/incidents", icon: FileText },
  { name: "Blockchain Logs", href: "/blockchain", icon: Database },
  { name: "Playbooks", href: "/playbooks", icon: BookOpen },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function CybersecuritySidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <div className={cn(
      "flex flex-col border-r border-dashboard-border bg-dashboard-card transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-dashboard-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground">CyberGuard AI</h1>
              <p className="text-xs text-muted-foreground">Dashboard</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 hover:bg-secondary"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Status Indicator */}
      <div className="p-4 border-b border-dashboard-border">
        {!collapsed ? (
          <div className="flex items-center space-x-2 p-2 rounded-lg bg-success/10 border border-success/20">
            <Activity className="h-4 w-4 text-success animate-pulse" />
            <div className="text-xs">
              <p className="font-medium text-success">System Online</p>
              <p className="text-muted-foreground">All services operational</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <Activity className="h-4 w-4 text-success animate-pulse" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 p-2">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary group",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className={cn(
                  "h-4 w-4 flex-shrink-0",
                  collapsed ? "mx-auto" : "mr-3"
                )} />
                {!collapsed && (
                  <>
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <Badge 
                        variant={item.name === "Real-Time Alerts" ? "destructive" : "secondary"}
                        className="h-5 w-5 p-0 text-xs flex items-center justify-center"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>
      </ScrollArea>

      {/* User Info */}
      {!collapsed && (
        <div className="p-4 border-t border-dashboard-border">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-xs font-medium text-primary-foreground">SA</span>
            </div>
            <div className="text-xs">
              <p className="font-medium text-foreground">Security Admin</p>
              <p className="text-muted-foreground">Analyst Level 3</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}