import { useState } from "react";
import Child from "./helper/child.tsx";

function WithoutUseCallback() {
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);

    // refrence იცვლება ყოველ რენდერზე
    const addTodo = () => {
        setTodos((prev) => [...prev, `Todo ${prev.length + 1}`]);
    };

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>

            <hr />

            <Child onAdd={addTodo} />

            {todos.map((t, i) => (
                <p key={i}>{t}</p>
            ))}
        </div>
    );
}

export default WithoutUseCallback;
