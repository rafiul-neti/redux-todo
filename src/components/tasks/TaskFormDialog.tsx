import { useEffect } from "react";
import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  type ITask,
  PRIORITY_LABEL,
  STATUS_LABEL,
  TASK_PRIORITY,
  TASK_STATUS,
  taskFormDefaultValue,
} from "@/redux/features/tasks";
import { selectTaskById } from "@/redux/features/tasks/tasks.selector";
import { addTask, updateTask } from "@/redux/features/tasks/tasks.slice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import type { RootState } from "@/redux/store";

export type DialogMode = "edit" | "create";

interface IProps {
  open: boolean;
  mode: DialogMode;
  onClose: () => void;
  editingId: string | null;
}

type TaskFormValues = Omit<ITask, "id" | "createdAt" | "updatedAt">;

export function TaskFormDialog({ open, mode, onClose, editingId }: IProps) {
  const { register, handleSubmit, control, reset } = useForm<TaskFormValues>();
  const dispatch = useAppDispatch();
  const editing = useAppSelector((state: RootState) =>
    editingId ? selectTaskById(state, editingId) : undefined,
  );

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && editing) {
      reset({
        title: editing.title,
        description: editing.description,
        priority: editing.priority,
        status: editing.status,
      });
    } else {
      reset(taskFormDefaultValue);
    }
  }, [open, mode, editing, reset]);

  const onSubmit: SubmitHandler<TaskFormValues> = (values) => {
    if (mode === "edit" && editingId) {
      // console.log({ id: editingId, ...values });
      dispatch(updateTask({ id: editingId, ...values }));
      toast.success("Task Updated Successfully.");
    } else {
      // console.log(values);
      dispatch(addTask(values));
      toast.success("Task Created Successfully.");
    }

    reset();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? "Edit task" : "New task"}
          </DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Update the details of this task."
              : "Capture what you need to get done."}
          </DialogDescription>
        </DialogHeader>

        <form
          id="task-form"
          className="space-y-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              autoFocus
              {...register("title")}
              placeholder="What needs doing?"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              rows={3}
              {...register("description")}
              placeholder="Optional details…"
            />
          </div>

          <div className="grid grid-cols-2 w-full">
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {TASK_STATUS.map((status) => (
                        <SelectItem key={status} value={status}>
                          {STATUS_LABEL[status]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Controller
                control={control}
                name="priority"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      {TASK_PRIORITY.map((priority) => (
                        <SelectItem key={priority} value={priority}>
                          {PRIORITY_LABEL[priority]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>
        </form>

        <DialogFooter>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button form="task-form" type="submit">
            {mode === "edit" ? "Save changes" : "Create task"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
