import React from "react";
import { useTodos } from "./hooks/useTodos";
import { useForm } from "./hooks/useForm";
import { TodoList } from "./components/TodoList";
import { TodoForm } from "./components/TodoForm";
import './style/index.css'

function CrudApplication() {
    const { todos, addTodo, updateTodo, deleteTodo } = useTodos();
    const addForm = useForm("");

    return (
        <div className="app-container">
            <h1>React CRUD</h1>

            <TodoForm form={addForm} onSubmit={addTodo} />
            <TodoList todos={todos} updateTodo={updateTodo} deleteTodo={deleteTodo} />
        </div>
    );
}

export default CrudApplication;
