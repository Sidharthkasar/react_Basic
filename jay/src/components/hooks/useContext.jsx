import React, { createContext, useContext } from "react";

// Create context
const MyContext = createContext();

function UseContext1() {
  return (
    <MyContext.Provider value="Hello Sid">
      <Child />
    </MyContext.Provider>
  );
}

function Child() {
  const msg = useContext(MyContext);
  return <h2>{msg}</h2>;
}

export default UseContext1;

// This file demonstrates the use of the useContext hook in React.
// The MyContext is created using createContext and provided with a value "Hello Sid" in the UseContext1 component.
// The Child component consumes the context value using the useContext hook and displays it in an h2 element.
// The useContext hook allows components to access the context value without needing to pass it down through props, making it easier to manage and share state across the component tree.