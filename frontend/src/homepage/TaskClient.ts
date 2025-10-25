import axios from "axios";

export type TaskJson = {
    id?: number;
    name: string;
    description: string;
    status: string;
}

const BASE_URL = "/api/tasks";

export const getAllTasks = async () : Promise<TaskJson[]> => {
    return axios.get(BASE_URL).then((response) => response.data);
}

export const createTask = async (task: TaskJson): Promise<TaskJson> => {
    return axios.post(BASE_URL, task)
}

export const updateTask = async (id: number, task: TaskJson): Promise<TaskJson> => {
    return axios.post(`/api/tasks/${id}`, task)
}

export const deleteTask = async (id: number): Promise<void> => {
    return axios.delete(`/api/tasks/${id}`)
}

