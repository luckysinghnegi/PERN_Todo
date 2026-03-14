import React, { Fragment, useEffect, useState } from 'react';

const Input = () => {
    const [input, setInput] = useState('');

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        if (!input.trim()) {
            alert("Please write something first!")
            return;
        }
        const todo = { description: input };
        try {
            await fetch(`${import.meta.env.VITE_BACKEND_URL}/createTodo`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(todo)
            });
            window.location.reload();
            setInput('');
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <div className='text-center mt-4 mb-10'>
                <h1>PERN Todo List</h1>
                <form action="" onSubmit={onSubmitHandler} className='flex flex-row  mt-4 items-center justify-content-center gap-2 w-20'>
                    <div className='d-flex justify-content-center mt-4 gap-2'>
                        <input type="text" className='form-control w-25' value={input} onChange={(e) => setInput(e.target.value)} />
                        <button className='btn btn-success' type="submit">Add Todo</button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default Input;
