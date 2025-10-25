import {useEffect, useState} from "react";
import {TaskTable} from "@/homepage/TaskTable";
import {TaskDialog} from "@/homepage/TaskDialog";
import {createTask, getAllTasks, updateTask, type TaskJson, deleteTask} from "@/homepage/TaskClient";
import {Button} from "@/components/ui/button.tsx";

export default function HomePage() {
    const [tasks, setTasks] = useState<TaskJson[]>([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState<TaskJson | null>(null);

    useEffect(() => {
        getAllTasks().then(setTasks);
    }, []);

    const handleSave = async (taskToCreate: TaskJson) => {
        if (taskToEdit) {
            await updateTask(taskToEdit.id!, {...taskToEdit, ...taskToCreate});
            const tasks = await getAllTasks();
            setTasks(tasks.sort((a, b) => a.id! - b.id!));
        } else {
            await createTask(taskToCreate);
            setTasks(await getAllTasks());
        }
        setDialogOpen(false);
        setTaskToEdit(null);
    }

    const handleDelete = async (id: number) => {
        await deleteTask(id)
        const tasks = await getAllTasks();
        setTasks(tasks.sort((a, b) => a.id! - b.id!));
    }

    const openCreateDialog = () => {
        setTaskToEdit(null);
        setDialogOpen(true);
    }

    const openEditDialog = (task: TaskJson) => {
        setTaskToEdit(task);
        setDialogOpen(true);
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="text-4xl font-bold">ASWF Full Stack Template</div>

            <div className="flex flex-row gap-2">
                <div className="text-2xl font-bold">Task List</div>
                <TaskDialog
                    open={dialogOpen}
                    onOpenChange={(isDialogOpen) => {
                        setDialogOpen(isDialogOpen);
                        if (!isDialogOpen) setTaskToEdit(null);
                    }}
                    mode={taskToEdit ? "edit" : "create"}
                    initialTask={taskToEdit ?? undefined}
                    onSave={handleSave}
                />
                <Button
                    onClick={openCreateDialog}
                >
                    Add Task
                </Button>
            </div>

            <TaskTable
                tasks={tasks}
                onEdit={openEditDialog}
                handleDelete={handleDelete}
            />
        </div>
    );
}
