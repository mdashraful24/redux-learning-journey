import { TaskItem } from "./TaskItem";
import { Card } from "@/components/ui/card";
import { ClipboardListIcon, FilterIcon } from "lucide-react";

export interface TaskListProps {
  onEdit: (id: string) => void;
}

export function TaskList({ onEdit }: TaskListProps) {
  const data = {
    data: [],
    pagination: {
      total: 0,
      totalPages: 0,
      page: 0,
      hasPrev: false,
      hasNext: false,
    },
  };
  const isFetching = false;
  const isLoading = false;

  const tasks = data?.data ?? [];
  const pagination = data?.pagination;

  if (isLoading) {
    return (
      <Card className="flex flex-col items-center gap-2 px-6 py-12 text-center text-muted-foreground">
        <p className="text-sm">Loading tasks…</p>
      </Card>
    );
  }

  if (!isLoading && pagination?.total === 0) {
    return (
      <Card className="flex flex-col items-center gap-2 px-6 py-12 text-center text-muted-foreground">
        <ClipboardListIcon className="size-8" />
        <p className="font-medium text-foreground">No tasks yet</p>
        <p className="text-sm">Click "New Task" to get started.</p>
      </Card>
    );
  }

  if (!isLoading && tasks.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-2 px-6 py-12 text-center text-muted-foreground">
        <FilterIcon className="size-8" />
        <p className="font-medium text-foreground">No matches</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`flex flex-col gap-3 transition-opacity ${isFetching ? "opacity-60" : ""}`}
      >
        {tasks.map((task) => (
          <TaskItem key={task?.id} task={task} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
}
