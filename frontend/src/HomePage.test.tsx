import {render, screen} from "@testing-library/react";
import HomePage from "@/HomePage.tsx";
import {expect, describe, it, beforeEach} from "vitest";
import {userEvent} from '@testing-library/user-event';

describe('Home Page', () => {

    const renderPage = () => {
        render(<HomePage/>);
    }

    beforeEach(() => {
        renderPage();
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
});