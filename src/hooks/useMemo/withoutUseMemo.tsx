import React, { useState } from "react";

// A hypothetical expensive function that simulates a time-consuming calculation
const expensiveCalculation = (num) => {
    console.log("Performing expensive calculation...");
    // Simulate heavy computation
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
        result += num;
    }
    return result;
};

function WithoutUseMemo() {
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);

    // ❌ NO useMemo — this runs on every render
    const calculation = expensiveCalculation(count); //

    const incrementCount = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const addTodo = () => {
        setTodos((prevTodos) => [...prevTodos, `New Todo ${prevTodos.length + 1}`]);
    };

    return (
        <div>
            <div>
                <h2>Count: {count}</h2>
                <button onClick={incrementCount}>Increment Count</button>
            </div>

            <div>
                <h2>Expensive Calculation Result:</h2>
                <p>{calculation}</p>
            </div>

            <hr />

            <div>
                <h2>My Todos</h2>
                {todos.map((todo, index) => (
                    <p key={index}>{todo}</p>
                ))}
                <button onClick={addTodo}>Add Todo</button>
            </div>
        </div>
    );
}

export default WithoutUseMemo;
