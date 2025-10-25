import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import type {TaskJson} from "@/homepage/TaskClient";
import {Button} from "@/components/ui/button";

type TaskTableProps = {
    tasks: TaskJson[],
    onEdit: (task: TaskJson) => void,
    handleDelete: (id: number) => Promise<void> | void;
};

export function TaskTable({tasks, onEdit, handleDelete}: TaskTableProps) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tasks.map((task) => (
                    <TableRow key={task.id}>
                        <TableCell>{task.name}</TableCell>
                        <TableCell>{task.description}</TableCell>
                        <TableCell>{task.status}</TableCell>
                        <TableCell>
                            <div className="flex gap-2">
                                <Button className="bg-blue-300" onClick={() => onEdit(task)}>Edit</Button>
                                <Button variant="destructive"   onClick={() => task.id != null && handleDelete(task.id)}>Delete</Button>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
