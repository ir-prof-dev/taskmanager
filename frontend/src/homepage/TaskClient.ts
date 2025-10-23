import axios from "axios";

export type TaskJson = {
    id: number;
    name: string;
    description: string;
    status: string;
}

const BASE_URL = "/api/task";

export const getAllTasks = async () : Promise<TaskJson[]> => {
    return axios.get(BASE_URL).then((response) => response.data);
}