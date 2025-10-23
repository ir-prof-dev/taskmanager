import {
    Table, TableBody, TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx"
import {useEffect, useState} from "react";
import {getAllTasks, type TaskJson} from "@/homepage/TaskClient.ts";

export function TaskTable() {

    const [tasks, setTasks] = useState<TaskJson[]>([])

    useEffect(() => {
        getAllTasks().then(setTasks)
    }, [])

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
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
