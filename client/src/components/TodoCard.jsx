import React, { useEffect, useState } from 'react'
import EditTodo from './EditTodo';

function TodoCard() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/todos`);
                const data = await response.json();
                setTodos(data);
            }
            catch (error) {
                console.log(error);
            }
        }
        fetchTodos();
    }, []);

    const deleteTodo = async (id) => {
        try {
            await fetch(`${import.meta.env.VITE_BACKEND_URL}/deleteTodo/${id}`, {
                method: 'DELETE'
            });
            setTodos(todos.filter((todo) => todo.todo_id !== id));
        } catch (error) {
            console.log(error);
        }
    }

    return (
        < div className='container mt-5' >
            <div className='row justify-content-center'>
                <div className='col-md-8'> {/* This centers the table horizontally and sets a max width */}
                    <table className='table table-hover text-center align-middle border'>
                        <thead className='table-light'>
                            <tr>
                                <th className="w-50">Description</th> {/* Gives description more room */}
                                <th>Edit</th>
                                <th>Delete</th>
                                <th>Completed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todos && todos.map((todo) => (
                                <tr key={todo.todo_id}>
                                    <td>{todo.description}</td>
                                    <td>
                                        <button className='btn btn-warning'><EditTodo todo={todo} /></button>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteTodo(todo.todo_id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                    <td>
                                        <p>{todo?.is_completed ? "Completed" : "Not Completed"}</p>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Simple check if list is empty */}
                    {todos?.length === 0 && <p className="text-center mt-3 text-muted">No todos found.</p>}
                </div>
            </div>
        </div >

    )
}


export default TodoCard;