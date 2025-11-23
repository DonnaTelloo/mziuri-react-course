import React, { useState } from "react";
import { TodoForm } from "./TodoForm";
import { useForm } from "../hooks/useForm";

export const TodoList = ({ todos, updateTodo, deleteTodo }) => {
    const [editingId, setEditingId] = useState(null);
    const editForm = useForm("");

    const startEdit = (todo) => {
        setEditingId(todo.id);
        editForm.setValue(todo.text);
    };

    const handleUpdate = () => {
        updateTodo(editingId, editForm.value);
        setEditingId(null);
        editForm.reset();
    };

    return (
        <div>
            {todos.map((todo) => (
                <div key={todo.id} className="todo-item">
                {editingId === todo.id ? (
                        <>
                            <TodoForm
                                form={editForm}
                                onSubmit={handleUpdate}
                                editing
                            />
                        </>
                    ) : (
                        <>
                            <span className="todo-text">{todo.text}</span>
                            <div className="btn-group">
                                <button className="btn-edit" onClick={() => startEdit(todo)}>Edit</button>
                                <button className="btn-delete" onClick={() => deleteTodo(todo.id)}>Delete</button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};
