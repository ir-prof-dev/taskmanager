import {TaskTable} from "@/homepage/TaskTable.tsx";
import {TaskDialog} from "@/homepage/TaskDialog.tsx";

const HomePage = () => {
    return (
        <div className={'flex flex-col gap-4'}>
            <div className="text-4xl font-bold">
                ASWF Full Stack Template
            </div>

            <div className={'flex flex-row gap-2'}>
                <div className={'text-2xl font-bold'}>Task List</div>
                <TaskDialog/>
            </div>

            <TaskTable/>
        </div>
    );
};

export default HomePage;