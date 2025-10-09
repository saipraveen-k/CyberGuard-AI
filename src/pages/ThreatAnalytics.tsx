import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import { TrendingUp, Target, Globe, Shield, Download } from "lucide-react"
import { useState } from "react"

const attackTypesData = [
  { type: "Malware", count: 145, percentage: 32 },
  { type: "Phishing", count: 98, percentage: 22 },
  { type: "DDoS", count: 76, percentage: 17 },
  { type: "Brute Force", count: 54, percentage: 12 },
  { type: "SQL Injection", count: 43, percentage: 9 },
  { type: "XSS", count: 36, percentage: 8 }
]

const threatSourcesData = [
  { country: "Russia", attacks: 234, color: "#ef4444" },
  { country: "China", attacks: 198, color: "#f97316" },
  { country: "North Korea", attacks: 156, color: "#eab308" },
  { country: "Iran", attacks: 89, color: "#22c55e" },
  { country: "Unknown", attacks: 67, color: "#6b7280" }
]

const weeklyTrendsData = [
  { week: "Week 1", blocked: 423, detected: 512, mitigated: 398 },
  { week: "Week 2", blocked: 567, detected: 643, mitigated: 523 },
  { week: "Week 3", blocked: 445, detected: 598, mitigated: 434 },
  { week: "Week 4", blocked: 678, detected: 756, mitigated: 645 }
]

const affectedSystemsData = [
  { system: "Web Servers", attacks: 234 },
  { system: "Email Gateway", attacks: 198 },
  { system: "Database", attacks: 156 },
  { system: "Endpoints", attacks: 143 },
  { system: "Network", attacks: 98 },
  { system: "Cloud Services", attacks: 76 }
]

const COLORS = ['#3b82f6', '#ef4444', '#f97316', '#eab308', '#22c55e', '#8b5cf6']

export default function ThreatAnalytics() {
  const [formData, setFormData] = useState({src_ip: '', packet_size: '', protocol: ''})
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          src_ip: formData.src_ip,
          dst_ip: "10.0.0.1",
          packet_size: parseInt(formData.packet_size),
          protocol: formData.protocol
        })
      })
      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.detail || 'Prediction failed')
      }
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Threat Analytics</h1>
          <p className="text-muted-foreground">Advanced threat intelligence and attack pattern analysis</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card border-danger/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Attacks</p>
                <p className="text-2xl font-bold text-danger">2,456</p>
                <p className="text-xs text-danger">+18% this month</p>
              </div>
              <Target className="h-8 w-8 text-danger" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Blocked</p>
                <p className="text-2xl font-bold text-success">2,213</p>
                <p className="text-xs text-success">90.1% success rate</p>
              </div>
              <Shield className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Under Investigation</p>
                <p className="text-2xl font-bold text-warning">156</p>
                <p className="text-xs text-warning">Active analysis</p>
              </div>
              <TrendingUp className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Threat Sources</p>
                <p className="text-2xl font-bold text-primary">67</p>
                <p className="text-xs text-primary">Countries/regions</p>
              </div>
              <Globe className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Threat Prediction */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle>AI Threat Prediction</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="src_ip">IP Address</Label>
              <Input id="src_ip" value={formData.src_ip} onChange={(e)=>setFormData({...formData, src_ip: e.target.value})} placeholder="e.g. 192.168.1.1" />
            </div>
            <div>
              <Label htmlFor="packet_size">Packet Size</Label>
              <Input id="packet_size" type="number" value={formData.packet_size} onChange={(e)=>setFormData({...formData, packet_size: e.target.value})} placeholder="e.g. 100" />
            </div>
            <div>
              <Label htmlFor="protocol">Protocol</Label>
              <Select value={formData.protocol} onValueChange={(value)=>setFormData({...formData, protocol: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select protocol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TCP">TCP</SelectItem>
                  <SelectItem value="UDP">UDP</SelectItem>
                  <SelectItem value="ICMP">ICMP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Predicting..." : "Predict Threat"}</Button>
          </form>
          {error && <p className="mt-2 text-destructive font-semibold">{error}</p>}
          {result && (
            <Card className="mt-4 border">
              <CardHeader>
                <CardTitle>Prediction Result</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Threat Score: <span className="font-bold">{result.threat_score}</span></p>
                <p>Label: <Badge variant={result.label === 'Suspicious' ? 'destructive' : 'secondary'}>{result.label}</Badge></p>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attack Types */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Attack Types Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attackTypesData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  label={({ type, percentage }) => `${type}: ${percentage}%`}
                >
                  {attackTypesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Threat Sources */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Top Threat Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {threatSourcesData.map((source, index) => (
                <div key={source.country} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="h-3 w-3 rounded-full" 
                      style={{ backgroundColor: source.color }}
                    />
                    <span className="font-medium">{source.country}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{source.attacks} attacks</span>
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div 
                        className="h-full rounded-full" 
                        style={{ 
                          width: `${(source.attacks / Math.max(...threatSourcesData.map(d => d.attacks))) * 100}%`,
                          backgroundColor: source.color 
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Trends */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Weekly Threat Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyTrendsData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="week" className="text-muted-foreground" tick={{ fontSize: 12 }} />
                <YAxis className="text-muted-foreground" tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="detected" stroke="hsl(var(--warning))" strokeWidth={2} name="Detected" />
                <Line type="monotone" dataKey="blocked" stroke="hsl(var(--success))" strokeWidth={2} name="Blocked" />
                <Line type="monotone" dataKey="mitigated" stroke="hsl(var(--primary))" strokeWidth={2} name="Mitigated" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Affected Systems */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Most Targeted Systems</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={affectedSystemsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis type="number" className="text-muted-foreground" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="system" className="text-muted-foreground" tick={{ fontSize: 12 }} width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="attacks" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
