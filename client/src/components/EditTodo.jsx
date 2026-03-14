import React, { useState } from 'react'

function EditTodo({ todo }) {

  const [description, setDescription] = useState(todo.description);
  const [check, setCheck] = useState(false);

  const updateTodo = async (e) => {
    e.preventDefault();
    try {
      const newDescription = { description: description, is_completed: check }
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/updateTodo/${todo.todo_id}`, {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDescription)

      })
      console.log(await response.json());
      window.location.reload()
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <>
      <button type="button" class="btn btn-warning btn-sm" data-toggle="modal" data-target={`#id${todo.todo_id}`}>
        Edit
      </button>

      <div class="modal" id={`id${todo.todo_id}`}>
        <div class="modal-dialog">
          <div class="modal-content">

            <div class="modal-header">
              <h4 class="modal-title">Modal Heading</h4>
              <button type="button" class="close" data-dismiss="modal" onClick={() => setDescription(todo.description)}>&times;</button>
            </div>

            <div class="modal-body">
              <input type="text" form='type-control' value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div class="modal-footer">
              <button type="button" class="btn btn-warning" data-dismiss="modal" onClick={(e) => updateTodo(e)}>Save</button>
              <button type="button" class="btn btn-danger" data-dismiss="modal" onClick={() => setDescription(todo.description)}>Close</button>
              <input type='checkbox' value={check} onChange={(e) => setCheck((prev) => !prev)} />
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default EditTodo