import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { useState, useEffect } from "react"
import { supabase } from "@/integrations/supabase/client"
import { useAuth } from "@/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"
import type { Json } from "@/integrations/supabase/types"

type PlaybookData = {
  id: string
  name: string
  description: string | null
  steps: Json
}



export default function Playbooks() {
  const { user } = useAuth()
  const { toast } = useToast()

  const [playbooks, setPlaybooks] = useState<PlaybookData[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [executingPlaybookId, setExecutingPlaybookId] = useState<string | null>(null)
  const [executionProgress, setExecutionProgress] = useState<number>(0)

  useEffect(() => {
    const fetchPlaybooks = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from("playbooks")
        .select("id, name, description, steps")
        .order("name", { ascending: true })

      if (error) {
        toast({
          title: "Error fetching playbooks",
          description: error.message,
          variant: "destructive",
        })
      } else if (data) {
        setPlaybooks(data)
      }
      setLoading(false)
    }

    fetchPlaybooks()
  }, [toast])

  const runPlaybook = async (playbook: PlaybookData) => {
    if (!user) {
      toast({
        title: "Not authenticated",
        description: "You must be logged in to run a playbook.",
        variant: "destructive",
      })
      return
    }

    if (!playbook.steps || !Array.isArray(playbook.steps)) {
      toast({
        title: "Invalid playbook steps",
        description: "This playbook has no valid steps to execute.",
        variant: "destructive",
      })
      return
    }

    setExecutingPlaybookId(playbook.id)
    setExecutionProgress(0)

    toast({
      title: `Running playbook: ${playbook.name}`,
      description: "Execution started",
    })

    const executionLog: { step: string; status: string }[] = []

    for (let i = 0; i < playbook.steps.length; i++) {
      const step = playbook.steps[i] as string
      toast({
        title: `Executing step ${i + 1}`,
        description: step,
      })

      // Simulate step execution delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      executionLog.push({ step, status: "completed" })
      setExecutionProgress(Math.round(((i + 1) / playbook.steps.length) * 100))
    }

    toast({
      title: `Playbook ${playbook.name} completed`,
      description: "All steps executed successfully",
    })

    setExecutingPlaybookId(null)
    setExecutionProgress(0)

    // Save execution log to Supabase
    const { error } = await supabase.from("playbook_executions").insert({
      playbook_id: playbook.id,
      executed_by: user.id,
      execution_log: executionLog,
      status: "completed",
      created_at: new Date().toISOString(),
      completed_at: new Date().toISOString(),
    })

    if (error) {
      toast({
        title: "Error saving execution log",
        description: error.message,
        variant: "destructive",
      })
    }
  }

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
                <p className="text-sm font-medium text-muted-foreground">Total Playbooks</p>
                <p className="text-2xl font-bold text-success">{playbooks.length}</p>
                <p className="text-xs text-success">Available for execution</p>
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
                {/* Placeholder: Could be fetched from DB */}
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
                {/* Placeholder */}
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
                {/* Placeholder */}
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
        {loading ? (
          <p>Loading playbooks...</p>
        ) : (
          playbooks.map((playbook) => {
            const isExecuting = executingPlaybookId === playbook.id
            return (
              <Card key={playbook.id} className="dashboard-card">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{playbook.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{playbook.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  {isExecuting && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Execution Progress</span>
                        <span>{executionProgress}%</span>
                      </div>
                      <Progress value={executionProgress} className="h-2" />
                    </div>
                  )}

                  {/* Run Playbook Button */}
                  <div className="flex justify-end">
                    <Button
                      variant="default"
                      disabled={isExecuting}
                      onClick={() => runPlaybook(playbook)}
                    >
                      Run Playbook
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
