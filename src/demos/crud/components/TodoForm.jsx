import React from "react";

export const TodoForm = ({ form, onSubmit, editing }) => {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form.value);
                form.reset();
            }}
            style={{ marginBottom: 20 }}
        >
            <input
                type="text"
                value={form.value}
                onChange={form.onChange}
                placeholder={editing ? "Update todo" : "Add new todo"}
            />
            <button>{editing ? "Update" : "Add"}</button>
        </form>
    );
};
