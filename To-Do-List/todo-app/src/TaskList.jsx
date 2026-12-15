import { useState } from "react";

function TaskList() {
    const [tasks, setTasks] = useState([
        {id: 1, text: 'Learn React', completed: false},
        {id: 2, text: 'Practice JavaScript', completed: false}
    ]);

    //store user input
    const [newTask, setNewTask] = useState('');

    //add new task
    function AddTask(event) {
        //prevent page refreshing
        event.preventDefault();

        //check is input is empty
        if (newTask.trim() === '') {
            return
        }

        // Add new task to list
        const task = {
            id: Date.now(),
            text: newTask.trim(),
            completed: false
        };

        setTasks(previousTasks => [...previousTasks, tasks]);

        // Clear the input
        setNewTask('');
    }

    // Change task to complete or incomplete
    function toggleTask(id) {
        setTasks(previousTasks => previousTasks.map((task) => {

            if (task.id === id) {
                return {
                    ...task,
                    completed: !task.completed
                };
            }

            return task;
        })
        ); 
    }

    // Delete task
    function deleteTask(id) {
        setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
    }

    return (
        <div>
            <h2>To-Do List</h2>

            <form onSubmit={AddTask}>

            <input 
                type="text"
                placeholder="Add a new task"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)} 
                />

            <button type="submit">
                + Add
            </button>
            </form>

            <ul>
                {tasks.map((task) => <li key={task.id}>{task.text}</li>)}
            </ul>
        </div>
    );
    
}
    
    // return (
    //     <div>
    //         <h2>My Tasks</h2>

    //         <ul>
    //             <li>Learn React</li>
    //             <li>Practice JavaScript</li>
    //             <li>Build Projects</li>
    //         </ul>
    //     </div>
    // );


export default TaskList;