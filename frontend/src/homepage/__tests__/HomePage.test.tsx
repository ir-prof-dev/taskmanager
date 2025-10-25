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
    ]

    beforeEach(async () => {
        vi.spyOn(TaskClient, "getAllTasks").mockResolvedValue(testTasks)
        render(<HomePage />)
        await screen.findByText(testTasks[0].name)
    })

    it('should show me the application title and table header ', () => {
        expect(screen.getByText("ASWF Full Stack Template")).toBeVisible()
        expect(screen.getByText("Task List")).toBeVisible()
    });

    it('should table headers', () => {
        expect(screen.getByRole("columnheader", {name: "Name"})).toBeVisible()
        expect(screen.getByRole("columnheader", {name: "Description"})).toBeVisible()
        expect(screen.getByRole("columnheader", {name: "Status"})).toBeVisible()
        expect(screen.getByRole("columnheader", {name: "Actions"})).toBeVisible()
    })

    it('should open the task modal when the "Add Task" button is clicked', async () => {
        const addTaskButton = screen.getByRole("button", {name: 'Add Task'});
        await userEvent.click(addTaskButton);
        expect(screen.getByText("Enter Task Details")).toBeVisible()

        expect(screen.getByRole("textbox", {name: "Name"})).toBeVisible()
        expect(screen.getByRole("textbox", {name: "Name"})).toHaveAttribute("placeholder", "Enter Task Name")

        expect(screen.getByRole("textbox", {name: "Description"})).toBeVisible()
        expect(screen.getByRole("textbox", {name: "Description"})).toHaveAttribute("placeholder", "Enter Task Description")

        expect(screen.getByRole("combobox", {name: "Status"})).toBeVisible()
        expect(screen.getByRole("combobox", {name: "Status"})).toHaveTextContent("Incomplete")

        expect(screen.getByRole("button", {name: "Cancel"})).toBeVisible()
        expect(screen.getByRole("button", {name: "Submit"})).toBeVisible()
    })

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



});