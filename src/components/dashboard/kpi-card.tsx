import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface KPICardProps {
  title: string
  value: number
  previousValue?: number
  icon: LucideIcon
  variant?: "default" | "success" | "warning" | "danger"
  suffix?: string
  prefix?: string
  className?: string
}

export function KPICard({ 
  title, 
  value, 
  previousValue, 
  icon: Icon, 
  variant = "default",
  suffix = "",
  prefix = "",
  className 
}: KPICardProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  // Animate counter
  useEffect(() => {
    setIsAnimating(true)
    const increment = value / 50
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        setIsAnimating(false)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, 20)

    return () => clearInterval(timer)
  }, [value])

  // Calculate percentage change
  const percentageChange = previousValue 
    ? ((value - previousValue) / previousValue) * 100 
    : 0

  const isPositive = percentageChange > 0
  const isNeutral = percentageChange === 0

  const variantStyles = {
    default: "border-dashboard-border hover:border-primary/30",
    success: "border-success/30 bg-gradient-to-br from-success/5 to-success/10",
    warning: "border-warning/30 bg-gradient-to-br from-warning/5 to-warning/10", 
    danger: "border-danger/30 bg-gradient-to-br from-danger/5 to-danger/10"
  }

  const iconStyles = {
    default: "text-primary",
    success: "text-success",
    warning: "text-warning",
    danger: "text-danger"
  }

  return (
    <Card className={cn("kpi-card", variantStyles[variant], className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold tracking-tight">
              {prefix}
              <span className={isAnimating ? "animate-counter" : ""}>
                {displayValue.toLocaleString()}
              </span>
              {suffix}
            </span>
          </div>
          
          {previousValue !== undefined && (
            <div className="flex items-center space-x-1 text-xs">
              <span className={cn(
                "font-medium",
                isPositive ? "text-success" : isNeutral ? "text-muted-foreground" : "text-danger"
              )}>
                {isPositive ? "+" : ""}{percentageChange.toFixed(1)}%
              </span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          )}
        </div>
        
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-full bg-muted/50 animate-float",
          iconStyles[variant]
        )}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  )
}