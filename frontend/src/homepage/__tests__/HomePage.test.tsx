import {render, screen, within} from "@testing-library/react";
import HomePage from "@/homepage/HomePage.tsx";
import {expect, describe, it, beforeEach} from "vitest";
import userEvent from '@testing-library/user-event';
import * as TaskClient from "@/homepage/TaskClient.ts";
import type {TaskJson} from "@/homepage/TaskClient.ts";

describe('Home Page', () => {
    const testTasks: TaskJson[] = [
        {id: 1, name: "Task 1", description: "Task Des 1", status: "Complete"},
        {id: 2, name: "Task 2", description: "Task Des 2", status: "Incomplete"},
    ];

    const createTaskSpy = vi.spyOn(TaskClient, "createTask").mockResolvedValue({
        name: "", description: "", status: ""
    });

    const updateTaskSpy = vi.spyOn(TaskClient, "updateTask").mockResolvedValue({} as any);
    const deleteTaskSpy = vi.spyOn(TaskClient, "deleteTask").mockResolvedValue();

    beforeEach(async () => {
        vi.spyOn(TaskClient, "getAllTasks").mockResolvedValue(testTasks);
        render(<HomePage />);
        await screen.findByText(testTasks[0].name);
    });

    it('should show me the application title and table header ', () => {
        expect(screen.getByText("ASWF Full Stack Template")).toBeVisible();
        expect(screen.getByText("Task List")).toBeVisible();
    });

    it('should table headers', () => {
        expect(screen.getByRole("columnheader", {name: "Name"})).toBeVisible();
        expect(screen.getByRole("columnheader", {name: "Description"})).toBeVisible();
        expect(screen.getByRole("columnheader", {name: "Status"})).toBeVisible();
        expect(screen.getByRole("columnheader", {name: "Actions"})).toBeVisible();
    });

    it('should open the task modal when the "Add Task" button is clicked', async () => {
        await userEvent.click(screen.getByRole("button", {name: 'Add Task'}));
        expect(screen.getByText("Enter Task Details")).toBeVisible();

        expect(screen.getByRole("textbox", {name: "Name"})).toBeVisible();
        expect(screen.getByRole("textbox", {name: "Name"})).toHaveAttribute("placeholder", "Enter Task Name");

        expect(screen.getByRole("textbox", {name: "Description"})).toBeVisible();
        expect(screen.getByRole("textbox", {name: "Description"})).toHaveAttribute("placeholder", "Enter Task Description");

        expect(screen.getByRole("combobox", {name: "Status"})).toBeVisible();
        expect(screen.getByRole("combobox", {name: "Status"})).toHaveTextContent("Incomplete");

        expect(screen.getByRole("button", {name: "Cancel"})).toBeVisible();
        expect(screen.getByRole("button", {name: "Submit"})).toBeVisible();
    });

    it('should fetch all tasks and display them in the table', async () => {
        expect(TaskClient.getAllTasks).toHaveBeenCalledTimes(1);

        const table = screen.getByRole('table');
        const rowgroups = within(table).getAllByRole('rowgroup');
        const tbody = rowgroups[1];

        const bodyRows = within(tbody).getAllByRole('row');
        expect(bodyRows).toHaveLength(2);

        const [r1, r2] = bodyRows;
        expect(within(r1).getByText("Task 1")).toBeVisible();
        expect(within(r1).getByText("Task Des 1")).toBeVisible();
        expect(within(r1).getByText("Complete")).toBeVisible();

        expect(within(r2).getByText("Task 2")).toBeVisible();
        expect(within(r2).getByText("Task Des 2")).toBeVisible();
        expect(within(r2).getByText("Incomplete")).toBeVisible();
    });

    it('should create a new task and save it', async () => {
        const testFormTaskInput: TaskJson = {
            name: "Test Task 1",
            description: "Test Task 1 Des",
            status: "Incomplete",
        };

        await userEvent.click(screen.getByRole("button", { name: /add task/i }));
        await userEvent.type(screen.getByRole("textbox", { name: /name/i }), testFormTaskInput.name);
        await userEvent.type(screen.getByRole("textbox", { name: /description/i }), testFormTaskInput.description);
        await userEvent.selectOptions(
            screen.getByRole("combobox", { name: /status/i }),
            testFormTaskInput.status
        );

        await userEvent.click(screen.getByRole("button", { name: /submit/i }));

        expect(createTaskSpy).toHaveBeenCalledTimes(1);
        expect(createTaskSpy).toHaveBeenCalledWith(testFormTaskInput);
    });

    it('should open Edit, allow changes, and call updateTask', async () => {
        const editButtons = screen.getAllByRole('button', { name: /edit/i });
        await userEvent.click(editButtons[0]);

        const nameInput = screen.getByRole('textbox', { name: /name/i });
        const descInput = screen.getByRole('textbox', { name: /description/i });
        expect(nameInput).toHaveValue("Task 1");
        expect(descInput).toHaveValue("Task Des 1");

        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, "Task 1 Updated");

        await userEvent.click(screen.getByRole('button', { name: /submit|save changes/i }));

        expect(updateTaskSpy).toHaveBeenCalledTimes(1);
        expect(updateTaskSpy).toHaveBeenCalledWith(1, expect.objectContaining({
            name: "Task 1 Updated"
        }));
    });

    it('should call deleteTask when Delete is clicked', async () => {
        const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
        await userEvent.click(deleteButtons[0]);

        expect(deleteTaskSpy).toHaveBeenCalledTimes(1);
        expect(deleteTaskSpy).toHaveBeenCalledWith(1);
    });

});
