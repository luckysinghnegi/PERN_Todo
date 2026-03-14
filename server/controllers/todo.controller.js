import Pool from "../config/db.js";
//CREATE A TODO
export const createTodo = async (req, res) => {
    try {
        const { description } = req.body;

        if (!description) {
            return res.status(400).json({ error: "Description is required" });
        }

        const newTodo = await Pool.query(
            "INSERT INTO todo (description) VALUES ($1) RETURNING *",
            [description]
        )
        res.status(201).json(newTodo.rows[0]);
    } catch (error) {
        console.error("Error creating todo", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export const getAllTodos = async (req, res) => {
    try {
        const allTodos = await Pool.query("SELECT * FROM todo  ORDER BY todo_id DESC");
        res.status(200).json(allTodos.rows);
    } catch (error) {
        console.error("Error fetching todos", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}


export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        
        const deletedTodo = await Pool.query(
            "DELETE FROM todo WHERE todo_id = $1 RETURNING *",
            [id]
        );
        res.status(200).json(deletedTodo.rows[0]);
    } catch (error) {
        console.error("Error deleting todo", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}


export const getTodoById = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await Pool.query(
            "SELECT * FROM todo WHERE todo_id = $1",
            [id]
        );
        if (todo.rows.length === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.status(200).json(todo.rows[0]);
    } catch (error) {
        console.error("Error fetching todo by id", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        let { description, is_completed } = req.body;
        if (is_completed == undefined) {
            is_completed = false;
        }
        const updatedTodo = await Pool.query(
            "UPDATE todo SET description = $1, is_completed = $2 WHERE todo_id = $3 RETURNING *",
            [description, is_completed, id]
        );
        res.status(200).json(updatedTodo.rows[0]);
    } catch (error) {
        console.error("Error updating todo", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

