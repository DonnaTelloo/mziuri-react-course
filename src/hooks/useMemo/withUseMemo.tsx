import React, { useState, useMemo } from 'react';

// A hypothetical expensive function that simulates a time-consuming calculation
const expensiveCalculation = (num) => {
    console.log('Performing expensive calculation...');
    // Simulate heavy computation
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
        result += num;
    }
    return result;
};

function WithUseMemo() {
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);


    // Memoize the result of expensiveCalculation.
    // It will only re-run if 'count' changes.
    const memoizedCalculation = useMemo(() => expensiveCalculation(count), [count]);

    console.log('count on render ----', count);
    console.log('memoizedCalculation', memoizedCalculation)

    const incrementCount = () => {
        setCount(prevCount => prevCount + 1);
    };

    const addTodo = () => {
        setTodos(prevTodos => [...prevTodos, `New Todo ${prevTodos.length + 1}`]);
    };

    return (
        <div>
            <div>
                <h2>Count: {count}</h2>
                <button onClick={incrementCount}>Increment Count</button>
            </div>

            <div>
                <h2>Expensive Calculation Result:</h2>
                <p>{memoizedCalculation}</p>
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

export default WithUseMemo;