import axios from "axios";
import {
    createTask,
    getAllTasks,
    updateTask,
    deleteTask,
    type TaskJson,
} from "@/homepage/TaskClient";
import { describe, it, expect, vi } from "vitest";

describe("TaskClient", () => {

    it("should get all tasks", async () => {
        const mockTasks: TaskJson[] = [
            { id: 1, name: "Task 1", description: "Des 1", status: "Complete" },
            { id: 2, name: "Task 2", description: "Des 2", status: "Incomplete" },
        ];

        const getSpy = vi.spyOn(axios, "get").mockResolvedValue({ data: mockTasks });

        const result = await getAllTasks();

        expect(getSpy).toHaveBeenCalledWith("/api/tasks");
        expect(result).toEqual(mockTasks);
    });

    it("should create a new task", async () => {
        const newTask: TaskJson = {
            name: "New Task",
            description: "New Description",
            status: "Incomplete",
        };

        const postSpy = vi.spyOn(axios, "post").mockResolvedValue({ data: newTask });

        await createTask(newTask);

        expect(postSpy).toHaveBeenCalledWith("/api/tasks", newTask);
    });

    it("should update an existing task", async () => {
        const updatedTask: TaskJson = {
            id: 1,
            name: "Updated Task",
            description: "Updated Description",
            status: "Complete",
        };

        const postSpy = vi.spyOn(axios, "post").mockResolvedValue({ data: updatedTask });

        await updateTask(updatedTask.id!, updatedTask);

        expect(postSpy).toHaveBeenCalledWith(`/api/tasks/${updatedTask.id}`, updatedTask);
    });

    it("should delete a task", async () => {
        const idToDelete = 3;

        const deleteSpy = vi.spyOn(axios, "delete").mockResolvedValue({});

        await deleteTask(idToDelete);

        expect(deleteSpy).toHaveBeenCalledWith(`/api/tasks/${idToDelete}`);
    });
});
