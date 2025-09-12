import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { category: 'Q1', performance: 85, target: 80 },
  { category: 'Q2', performance: 92, target: 85 },
  { category: 'Q3', performance: 78, target: 90 },
  { category: 'Q4', performance: 96, target: 95 },
]

export function PerformanceChart() {
  return (
    <Card className="dashboard-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>Performance vs Target</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="category" 
              className="text-muted-foreground"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              className="text-muted-foreground"
              tick={{ fontSize: 12 }}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
              formatter={(value: number, name: string) => [`${value}%`, name.charAt(0).toUpperCase() + name.slice(1)]}
            />
            <Bar 
              dataKey="target" 
              fill="hsl(var(--muted))" 
              radius={[4, 4, 0, 0]}
              name="target"
            />
            <Bar 
              dataKey="performance" 
              fill="hsl(var(--primary))" 
              radius={[4, 4, 0, 0]}
              name="performance"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}