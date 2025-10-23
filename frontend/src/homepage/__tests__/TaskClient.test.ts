import axios from "axios";
import {getAllTasks, type TaskJson} from "@/homepage/TaskClient.ts";
import {describe, vi, it, expect} from "vitest";

describe('Task Client', () => {

    const fetchedData: TaskJson[] = [
        { id: 1, name: "Test Task 1", description: "Test Task 1 Des", status: "Complete"},
        { id: 2, name: "Test Task 2", description: "Test Task 2 Des", status: "Incomplete"},
    ]

    vi.spyOn(axios, 'get').mockResolvedValue({ data: fetchedData });

    it('should get all tasks', async () => {
        const fetchedTasks = await getAllTasks();
        expect(fetchedTasks).toEqual(fetchedData);
    });
});