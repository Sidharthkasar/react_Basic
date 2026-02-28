import React, { useState, useMemo } from "react";

function UseMemoDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // useMemo remembers the calculated value
  const doubledCount = useMemo(() => {
    console.log("Calculating...");
    return count * 2;
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <h3>Doubled Count: {doubledCount}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}

export default UseMemoDemo;
// This file demonstrates the use of the useMemo hook in React.
// The UseMemoDemo component initializes a count state variable and a text state variable.
// The doubledCount is calculated using useMemo, which only recalculates when the count changes, improving performance by avoiding unnecessary calculations when the text changes.
// The component renders the count, the doubled count, a button to increase the count, and an input field to update the text.