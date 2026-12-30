import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  AlertTriangle, Shield, Brain, Clock, MapPin, Ban, Eye, CheckCircle,
  Activity, TrendingUp, BarChart3, PieChart, Hash, User, Settings, LogOut,
  Search, Filter, Zap, ShieldOff, Bell, Globe
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, BarChart, Bar } from "recharts";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { toast } from "sonner";

export default function CyberGuardDashboard() {
  const { user, userRole, loading, signOut } = useAuth();
  const navigate = useNavigate();
  
  const [alerts, setAlerts] = useState<Tables<"alerts">[]>([]);
  const [incidents, setIncidents] = useState<Tables<"incidents">[]>([]);
  const [blockchainLogs, setBlockchainLogs] = useState<Tables<"blockchain_logs">[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  // Fetch real-time data
  useEffect(() => {
    if (user) {
      fetchAlerts();
      fetchIncidents();
      fetchBlockchainLogs();
      
      // Subscribe to realtime updates
      const alertsChannel = supabase
        .channel('alerts-changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'alerts' }, fetchAlerts)
        .subscribe();
        
      const incidentsChannel = supabase
        .channel('incidents-changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'incidents' }, fetchIncidents)
        .subscribe();

      return () => {
        supabase.removeChannel(alertsChannel);
        supabase.removeChannel(incidentsChannel);
      };
    }
  }, [user]);

  const fetchAlerts = async () => {
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);
    
    if (error) {
      console.error('Error fetching alerts:', error);
      toast.error('Failed to fetch alerts');
    } else {
      setAlerts(data || []);
    }
  };

  const fetchIncidents = async () => {
    const { data, error } = await supabase
      .from('incidents')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);
    
    if (error) {
      console.error('Error fetching incidents:', error);
    } else {
      setIncidents(data || []);
    }
  };

  const fetchBlockchainLogs = async () => {
    const { data, error } = await supabase
      .from('blockchain_logs')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(10);
    
    if (error) {
      console.error('Error fetching blockchain logs:', error);
    } else {
      setBlockchainLogs(data || []);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-500/20 text-red-400 border-red-500/50";
      case "high": return "bg-orange-500/20 text-orange-400 border-orange-500/50";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "low": return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/50";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-red-400";
      case "investigating": return "text-yellow-400";
      case "contained": return "text-blue-400";
      case "resolved": return "text-green-400";
      default: return "text-gray-400";
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = searchTerm === "" || 
      alert.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || alert.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  // Mock data for charts
  const attackTrendsData = [
    { time: "00:00", attacks: 12 },
    { time: "04:00", attacks: 19 },
    { time: "08:00", attacks: 35 },
    { time: "12:00", attacks: 28 },
    { time: "16:00", attacks: 42 },
    { time: "20:00", attacks: 31 }
  ];

  const attackTypesData = [
    { name: "Malware", value: 35, color: "#ef4444" },
    { name: "Phishing", value: 25, color: "#f59e0b" },
    { name: "DDoS", value: 20, color: "#8b5cf6" },
    { name: "Brute Force", value: 15, color: "#3b82f6" },
    { name: "Other", value: 5, color: "#6b7280" }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Shield className="w-12 h-12 animate-pulse mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="border-b bg-card/50 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Shield className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">CyberGuard AI</h1>
              <p className="text-sm text-muted-foreground">Real-Time Threat Detection & Response</p>
            </div>
          </div>
          
          {/* User Access Panel */}
          <div className="flex items-center space-x-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium">{user.email}</p>
              <Badge variant="outline" className="text-xs capitalize">
                {userRole || 'user'}
              </Badge>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Search & Filter Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search incidents, IPs, domains..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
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
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Response Playbook Shortcuts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Quick Response Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button variant="destructive" size="sm">
                <Ban className="mr-2 h-4 w-4" />
                Block IP
              </Button>
              <Button variant="outline" size="sm">
                <ShieldOff className="mr-2 h-4 w-4" />
                Isolate Host
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="mr-2 h-4 w-4" />
                Notify Team
              </Button>
              <Button variant="outline" size="sm">
                <Activity className="mr-2 h-4 w-4" />
                Run Scan
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Live Threat Alerts */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Live Threat Alerts ({filteredAlerts.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4">
                  {filteredAlerts.map((alert) => (
                    <Card key={alert.id} className="border-l-4 border-l-primary">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={getSeverityColor(alert.severity)}>
                                {alert.severity}
                              </Badge>
                              <Badge variant="outline">{alert.category}</Badge>
                            </div>
                            <h4 className="font-semibold">{alert.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {alert.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {alert.source}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {new Date(alert.created_at).toLocaleString()}
                          </span>
                          <span className={`flex items-center gap-1 ${getStatusColor(alert.status)}`}>
                            <Activity className="w-4 h-4" />
                            {alert.status}
                          </span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            Investigate
                          </Button>
                          <Button size="sm" variant="outline">
                            <Ban className="w-4 h-4 mr-1" />
                            Block
                          </Button>
                          <Button size="sm" variant="outline">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Resolve
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Global Threat Map */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Threat Map
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative h-[400px] bg-gradient-to-br from-blue-950/30 to-purple-950/30 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Globe className="w-24 h-24 mx-auto text-primary/50 animate-pulse" />
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 justify-center text-sm">
                        <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-red-400">Russia: 3 attacks</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center text-sm">
                        <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
                        <span className="text-orange-400">China: 2 attacks</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center text-sm">
                        <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" />
                        <span className="text-yellow-400">Unknown: 1 attack</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Incident Timeline & AI Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Incident Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-4">
                  {incidents.map((incident) => (
                    <div key={incident.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${getSeverityColor(incident.severity)}`} />
                        <div className="w-px h-full bg-border mt-2" />
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm text-muted-foreground">
                            {new Date(incident.created_at).toLocaleTimeString()}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {incident.attack_type || 'Unknown'}
                          </Badge>
                        </div>
                        <h4 className="font-medium">{incident.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {incident.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-500" />
                AI Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <div className="space-y-4">
                  <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                    <h4 className="font-semibold mb-2">Threat Assessment</h4>
                    <p className="text-sm text-muted-foreground">
                      Multiple brute-force attempts detected from 203.12.44.89. Pattern suggests automated attack tool. Recommend immediate IP blocking and credential rotation.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <h4 className="font-semibold mb-2">Recommended Actions</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>✓ Block source IP immediately</li>
                      <li>✓ Review authentication logs</li>
                      <li>✓ Enable MFA for affected accounts</li>
                      <li>✓ Update firewall rules</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                    <h4 className="font-semibold mb-2">MITRE ATT&CK Mapping</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">T1110 - Brute Force</Badge>
                      <Badge variant="outline" className="text-xs">T1078 - Valid Accounts</Badge>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Analytics & Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Attack Trends (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={attackTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="attacks" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    dot={{ fill: '#8b5cf6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Attack Types Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {attackTypesData.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="text-sm">{entry.name}</span>
                    </div>
                    <span className="text-sm font-medium">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Blockchain Audit Log */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-green-500" />
              Blockchain Audit Log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium">Timestamp</th>
                    <th className="text-left py-3 px-4 font-medium">Action</th>
                    <th className="text-left py-3 px-4 font-medium">Hash</th>
                    <th className="text-left py-3 px-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {blockchainLogs.map((log) => (
                    <tr key={log.id} className="border-b border-border/50 hover:bg-accent/50">
                      <td className="py-3 px-4 text-sm">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm">{log.action}</td>
                      <td className="py-3 px-4 text-sm font-mono text-xs">
                        {log.hash.substring(0, 32)}...
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-green-400 border-green-500/50">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}