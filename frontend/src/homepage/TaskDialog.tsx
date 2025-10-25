import {Button} from "@/components/ui/button.tsx"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog.tsx"
import {Input} from "@/components/ui/input.tsx"
import {Label} from "@/components/ui/label.tsx"
import {type ChangeEvent, useState} from "react";
import type {TaskJson} from "@/homepage/TaskClient.ts";

export function TaskDialog() {
    
    const [task, setTask] = useState<TaskJson>({
        id: 0, 
        name: "",
        description: "",
        status: "",
    })

    const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const name = event.target.name
        const value = event.target.value;
        setTask((prev) => ({
            ...prev,
            [name]: name === "id" ? Number(value) : value,
        }))
    }
    
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button variant="outline">Add Task</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]" aria-describedby={undefined}>
                    <DialogHeader>
                        <DialogTitle>Enter Task Details</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">Name</Label>
                            <Input id="name-1" name="name" placeholder="Enter Task Name"/>
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="des-1">Description</Label>
                            <Input id="des-1" name="description" placeholder="Enter Task Description"/>
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="task-priority">Status</Label>
                            <select
                                id="task-priority"
                                name="status"
                                className="border border-input bg-background rounded-md px-3 py-2 text-sm"
                                defaultValue="incomplete"
                            >
                                <option value="complete">Complete</option>
                                <option value="incomplete">Incomplete</option>
                            </select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Submit</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
