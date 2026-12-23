import { useState, useEffect } from "react";

function TaskList() {

    //LocalStorage to load saved tasks
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');

        return savedTasks
            ? JSON.parse(savedTasks)
            : [
                {id: 1, text: "Learn React", completed: false},
                {id: 2, text: "Practise JavaScript", completed: false}
            ]
    });

    //store user input
    const [newTask, setNewTask] = useState('');

    // Store id of edited tasks
    const [editTaskId, setEditTaskId] = useState(null);

    // store edited task description
    const [editedText, setEditedText] = useState('');

    // Filter through tasks
    const [filter, setFilter] = useState('all');

    // save tasks when they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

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

        setTasks(previousTasks => [...previousTasks, task]);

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

    // start editing a task
    function startEditing(task) {
        setEditTaskId(task.id);
        setEditedText(task.text);
    }

    // save edited task
    function saveEdit(id) {
        if (editedText.trim() === '') {
            return;
        }

        setTasks((previousTasks) => 
            previousTasks.map((task) =>
                task.id === id
                    ? {...task, text: editedText.trim() }
                    : task
            )
        );

        // Exit edit mode
        setEditTaskId(null);
        setEditedText('');
    }

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        if (filter === 'active') {
            return !task.completed;
        }

        if (filter === 'completed') {
            return task.completed;
        }

        return true;
    });

    // Task statistics
    const totalTasks = tasks.length;

    const completedTasks =  tasks.filter((task) => task.completed).length;

    const activeTasks = totalTasks - completedTasks;

    return (
        <div className="task-container">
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
            
            <div className="task-stats">
                <p>Total: {totalTasks}</p>

                <p>Completed: {completedTasks}</p>

                <p>Active: {activeTasks}</p>
            </div>

            <div className="filter-buttons">
                <button type="button" onClick={() => setFilter('all')}>All</button>

                <button type="button" onClick={() => setFilter('active')}>Active</button>

                <button type="button" onClick={() => setFilter('completed')}>Completed</button>
            </div>

            <ul>
                {filteredTasks.length === 0 ? (
                    <p className="empty-message">
                        No task found. Add a task!
                    </p>
                ) : (
                    filteredTasks.map((task) => (
                        <li key={task.id}>

                        {editTaskId === task.id ? (

                            // Show input when editing
                                <>
                                <input
                                    type="text"
                                    value={editedText}
                                    onChange={(event) =>
                                    setEditedText(event.target.value)
                                    }
                                />

                                <button onClick={() => saveEdit(task.id)}>
                                    Save
                                </button>

                                <button onClick={() => {
                                    setEditTaskId(null);
                                    setEditedText('');
                                }}>
                                    Cancel
                                </button>
                                </>

                            ) : (

                                // Show normal task display
                                <>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                />

                                <span
                                    style={{
                                    textDecoration: task.completed
                                        ? 'line-through'
                                        : 'none'
                                    }}
                                >
                                    {task.text}
                                </span>

                                <button onClick={() => startEditing(task)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteTask(task.id)}>
                                    Delete
                                </button>
                                </>

                            )}

                            </li>
                    ))
                )}
            </ul>

        </div>
    );
    
}

export default TaskList;