import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { month: 'Jan', revenue: 45000, expenses: 35000 },
  { month: 'Feb', revenue: 52000, expenses: 38000 },
  { month: 'Mar', revenue: 48000, expenses: 42000 },
  { month: 'Apr', revenue: 61000, expenses: 45000 },
  { month: 'May', revenue: 55000, expenses: 41000 },
  { month: 'Jun', revenue: 67000, expenses: 47000 },
  { month: 'Jul', revenue: 73000, expenses: 52000 },
  { month: 'Aug', revenue: 69000, expenses: 49000 },
  { month: 'Sep', revenue: 78000, expenses: 54000 },
  { month: 'Oct', revenue: 82000, expenses: 58000 },
  { month: 'Nov', revenue: 76000, expenses: 56000 },
  { month: 'Dec', revenue: 89000, expenses: 61000 },
]

export function RevenueChart() {
  return (
    <Card className="dashboard-card col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>Revenue vs Expenses</span>
          <div className="flex space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="h-3 w-3 rounded-full bg-primary"></div>
              <span className="text-muted-foreground">Revenue</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-3 w-3 rounded-full bg-danger"></div>
              <span className="text-muted-foreground">Expenses</span>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="month" 
              className="text-muted-foreground"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              className="text-muted-foreground"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
              formatter={(value: number, name: string) => [
                `$${value.toLocaleString()}`, 
                name.charAt(0).toUpperCase() + name.slice(1)
              ]}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="expenses" 
              stroke="hsl(var(--danger))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--danger))', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'hsl(var(--danger))', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}