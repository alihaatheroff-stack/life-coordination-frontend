import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Heart, CheckCircle2, Circle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface PracticeTask {
  id: string;
  task_description: string;
  task_type: string;
  completed: boolean;
}

interface PracticeSectionProps {
  topicId?: string;
  topicName?: string;
}

export function PracticeSection({ topicId, topicName }: PracticeSectionProps) {
  const [tasks, setTasks] = useState<PracticeTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (topicId && userId) {
      loadTasks();
    }
  }, [topicId, userId]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUserId(user?.id || null);
  };

  const loadTasks = async () => {
    if (!topicId || !userId) return;
    
    try {
      setLoading(true);
      
      // Get tasks for this topic
      const { data: tasksData, error: tasksError } = await supabase
        .from("practice_tasks")
        .select("*")
        .eq("topic_id", topicId);

      if (tasksError) throw tasksError;

      // Get user's completions
      const { data: completions, error: completionsError } = await supabase
        .from("user_practice_completions")
        .select("task_id")
        .eq("user_id", userId);

      if (completionsError) throw completionsError;

      const completedTaskIds = new Set(completions?.map(c => c.task_id) || []);

      const enrichedTasks = (tasksData || []).map(task => ({
        ...task,
        completed: completedTaskIds.has(task.id)
      }));

      setTasks(enrichedTasks);
    } catch (error) {
      console.error("Error loading tasks:", error);
      toast({
        title: "Error",
        description: "Failed to load practice tasks",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (taskId: string, currentlyCompleted: boolean) => {
    if (!userId) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to track your progress",
        variant: "destructive",
      });
      return;
    }

    try {
      if (currentlyCompleted) {
        // Remove completion
        await supabase
          .from("user_practice_completions")
          .delete()
          .eq("task_id", taskId)
          .eq("user_id", userId);
      } else {
        // Add completion
        await supabase
          .from("user_practice_completions")
          .insert({
            user_id: userId,
            task_id: taskId,
          });
      }

      // Update local state
      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, completed: !currentlyCompleted } : task
      ));

      toast({
        title: currentlyCompleted ? "Unmarked" : "Great job!",
        description: currentlyCompleted 
          ? "Task unmarked" 
          : "Keep putting your faith into action!",
      });
    } catch (error) {
      console.error("Error toggling task:", error);
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-primary" />
          Do Unto Others - Practice Tasks
          {topicName && <Badge variant="secondary">{topicName}</Badge>}
        </CardTitle>
        <CardDescription>
          Apply what you've learned through these practical action steps
        </CardDescription>
        {totalCount > 0 && (
          <div className="text-sm text-muted-foreground">
            Completed: {completedCount} / {totalCount}
          </div>
        )}
      </CardHeader>
      <CardContent>
        {!userId ? (
          <p className="text-center text-muted-foreground py-4">
            Please sign in to track your practice tasks
          </p>
        ) : loading ? (
          <p className="text-center text-muted-foreground py-4">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No practice tasks available for this topic yet
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border transition-colors",
                  task.completed ? "bg-primary/5 border-primary/20" : "hover:bg-accent"
                )}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => toggleTask(task.id, task.completed)}
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </Button>
                <div className="flex-1 space-y-1">
                  <p className={cn(
                    "text-sm",
                    task.completed && "line-through text-muted-foreground"
                  )}>
                    {task.task_description}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {task.task_type}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
