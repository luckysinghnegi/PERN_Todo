CREATE DATABASE pern_todo;

CREATE TABLE if not exists todo (
    todo_id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE
);     