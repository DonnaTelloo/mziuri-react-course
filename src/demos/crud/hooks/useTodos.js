import { useState } from "react";

export const useTodos = () => {
    const [todos, setTodos] = useState([]);

    // CREATE
    const addTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text,
        };
        setTodos((prev) => [...prev, newTodo]);
    };

    // UPDATE
    const updateTodo = (id, newText) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, text: newText } : todo
            )
        );
    };

    // DELETE
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    return { todos, addTodo, updateTodo, deleteTodo };
};
