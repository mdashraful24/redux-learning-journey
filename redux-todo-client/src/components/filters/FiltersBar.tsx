import { SearchIcon, XIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRIORITY_LABELS, STATUS_LABELS, TASK_PRIORITIES, TASK_STATUS } from "@/redux/features/tasks";
import { changePriorityFilter, changeQuery, changeSortMode, changeStatusFilter, clearFilters, selectPriorityFilter, selectQuery, selectSortModeFilter, selectStatusFilter, type TSortMode } from "@/redux/features/filters";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

const SORT_LABEL: Record<TSortMode, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
};

export function FiltersBar() {
  const dispatch = useAppDispatch();
  const query = useAppSelector(selectQuery);
  const status = useAppSelector(selectStatusFilter);
  const priority = useAppSelector(selectPriorityFilter);
  const sort = useAppSelector(selectSortModeFilter);

  return (
    <Card className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tasks…"
          className="pl-9"
          onChange={(e) => dispatch(changeQuery(e.target.value))}
          value={query}
        />
      </div>

      <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
        <Select
          value={status}
          onValueChange={(value) => dispatch(changeStatusFilter(value as typeof status))}
        >
          <SelectTrigger className="min-w-30">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {TASK_STATUS.map((status) => (
              <SelectItem key={status} value={status}>
                {STATUS_LABELS[status]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={priority}
          onValueChange={(value) => dispatch(changePriorityFilter(value as typeof priority))}
        >
          <SelectTrigger className="min-w-30">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            {TASK_PRIORITIES.map((priority) => (
              <SelectItem key={priority} value={priority}>
                {PRIORITY_LABELS[priority]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={sort}
          onValueChange={(value) => dispatch(changeSortMode(value as typeof sort))}
        >
          <SelectTrigger className="min-w-30">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All sorts</SelectItem>
            {(Object.keys(SORT_LABEL) as TSortMode[]).map((key) => (
              <SelectItem key={key} value={key}>
                {SORT_LABEL[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => dispatch(clearFilters())}
      >
        <XIcon className="size-4" /> Clear
      </Button>
    </Card>
  );
}
