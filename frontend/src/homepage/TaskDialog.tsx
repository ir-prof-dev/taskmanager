import { Button } from "@/components/ui/button";
import {
    Dialog, DialogClose, DialogContent, DialogFooter,
    DialogHeader, DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {type ChangeEvent, type FormEvent, useEffect, useState} from "react";
import type { TaskJson } from "@/homepage/TaskClient";

type Mode = "create" | "edit";

type TaskDialogProps = {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    mode: Mode;
    initialTask?: TaskJson;
    onSave: (draft: TaskJson) => Promise<void> | void;
};

export function TaskDialog({ open, onOpenChange, mode, initialTask, onSave }: TaskDialogProps) {
    const [form, setForm] = useState<TaskJson>({
        id: initialTask?.id,
        name: initialTask?.name ?? "",
        description: initialTask?.description ?? "",
        status: initialTask?.status ?? "Incomplete",
    });

    useEffect(() => {
        setForm({
            id: initialTask?.id,
            name: initialTask?.name ?? "",
            description: initialTask?.description ?? "",
            status: initialTask?.status ?? "Incomplete",
        });
    }, [initialTask, open]);

    function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: name === "id" ? Number(value) : value }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        await onSave(form);
        if (mode === "create") {
            setForm({ name: "", description: "", status: "Incomplete" } as TaskJson);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]" aria-describedby={undefined}>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>{mode === "edit" ? "Edit Task" : "Enter Task Details"}</DialogTitle>
                    </DialogHeader>

                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">Name</Label>
                            <Input
                                id="name-1"
                                name="name"
                                placeholder="Enter Task Name"
                                value={form.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="des-1">Description</Label>
                            <Input
                                id="des-1"
                                name="description"
                                placeholder="Enter Task Description"
                                value={form.description}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="task-status">Status</Label>
                            <select
                                id="task-status"
                                name="status"
                                className="border border-input bg-background rounded-md px-3 py-2 text-sm"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="Incomplete">Incomplete</option>
                                <option value="Complete">Complete</option>
                            </select>
                        </div>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">{mode === "edit" ? "Save Changes" : "Submit"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
