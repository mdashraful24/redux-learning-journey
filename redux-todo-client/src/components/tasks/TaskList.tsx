import { TaskItem } from "./TaskItem";
import { Card } from "@/components/ui/card";
import { useGetTasksQuery } from "@/redux/baseApi";
import { selectFilters } from "@/redux/features/filters/filters.selectors";
import type { ITask } from "@/redux/features/tasks";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { ClipboardListIcon, FilterIcon } from "lucide-react";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink } from "../ui/pagination";
import { pageChanged } from "@/redux/features/filters";

export interface TaskListProps {
  onEdit: (id: string) => void;
}

const getPageNumbers = (current: number, totalPages: number) => {
  const pages: ("*" | number)[] = [1];

  if (current > 3) {
    pages.push("*");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < totalPages - 2) {
    pages.push("*");
  }

  pages.push(totalPages);

  return pages;
}

export function TaskList({ onEdit }: TaskListProps) {
  const dispatch = useAppDispatch();
  const filter = useAppSelector(selectFilters);

  const { data, isLoading, isFetching } = useGetTasksQuery({
    ...filter, limit: 10
  }, {
    // pollingInterval: 30000,
    // refetchOnMountOrArgChange: true,
    // refetchOnFocus: true,
  });

  const tasks = data?.data ?? [];
  const pagination = data?.pagination;

  const current = pagination?.page || 1;
  const totalPages = pagination?.totalPages || 1;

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
        {tasks.map((task: ITask) => (
          <TaskItem key={task?.id} task={task} onEdit={onEdit} />
        ))}
      </div>
      {
        pagination && totalPages > 1 && (
          <Pagination className="text-foreground">
            <PaginationContent>
              <PaginationItem>
                <PaginationLink
                  onClick={() => current > 1 && dispatch(pageChanged(current - 1))}
                  aria-disabled={current === 1}
                >
                  Previous
                </PaginationLink>
              </PaginationItem>

              {getPageNumbers(current, totalPages).map((page) => (
                page === "*" ? (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={page}>
                    <PaginationLink
                      isActive={current === page}
                      onClick={() => dispatch(pageChanged(page))}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                )
              ))}

              <PaginationItem>
                <PaginationLink
                  onClick={() => current < totalPages && dispatch(pageChanged(current + 1))}
                  aria-disabled={current === totalPages}
                >
                  Next
                </PaginationLink>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )
      }
    </div>
  );
}
