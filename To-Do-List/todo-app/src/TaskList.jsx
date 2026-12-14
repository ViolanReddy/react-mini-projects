import { useState } from "react";

function TaskList() {
    const [tasks, setTasks] = useState([
        {}
    ])
    
    return (
        <div>
            <h2>My Tasks</h2>

            <ul>
                <li>Learn React</li>
                <li>Practice JavaScript</li>
                <li>Build Projects</li>
            </ul>
        </div>
    );
}

export default TaskList;