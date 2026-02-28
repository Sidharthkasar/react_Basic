import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(10);
  console.log(count);
  
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;
// This file demonstrates the use of React hooks, specifically the useState hook, 
// to manage state in a functional component. The Counter component initializes a count 
//  variable to 0 and provides a button to increment the count when clicked. 
// The current count is displayed in an h2 element.