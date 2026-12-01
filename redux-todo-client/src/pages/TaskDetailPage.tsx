import { useNavigate } from "react-router-dom";
import { formatDistanceToNow, format } from "date-fns";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PriorityBadge } from "@/components/tasks/PriorityBadge";
import { STATUS_LABEL, type ITask } from "@/redux/features/tasks";

export function TaskDetailPage() {
  const navigate = useNavigate();

  const task: ITask = {
    id: "asdfasdfa9s7d86fasdf76a5",
    title: "Test",
    description: "Test",
    priority: "medium",
    status: "pending",
    createdAt: 1111111111111,
    updatedAt: 1111111111111,
  };
  const isLoading = false;
  const isError = false;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/40 flex items-center justify-center">
        <p className="text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (isError || !task) {
    return (
      <div className="min-h-screen bg-muted/40 flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Task not found.</p>
        <Button variant="outline" onClick={() => navigate("/")}>
          <ArrowLeftIcon className="size-4" /> Back to tasks
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <main className="container mx-auto max-w-3xl px-4 py-8 space-y-5">
        <header className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
            <ArrowLeftIcon className="size-4" /> Back
          </Button>
        </header>

        <Card className="p-6 space-y-4">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold">{task.title}</h1>
            {task.description && (
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {task.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Status
              </span>
              <span>{STATUS_LABEL[task.status]}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Priority
              </span>
              <PriorityBadge priority={task.priority} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Created
              </span>
              <span title={format(task.createdAt, "PPpp")}>
                {formatDistanceToNow(task.createdAt, { addSuffix: true })}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                Updated
              </span>
              <span title={format(task.updatedAt, "PPpp")}>
                {formatDistanceToNow(task.updatedAt, { addSuffix: true })}
              </span>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
