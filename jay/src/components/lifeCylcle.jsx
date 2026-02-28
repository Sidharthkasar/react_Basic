import React, { Component } from "react";

class LifeCycleDemo extends Component {
  constructor() {
    super();
    console.log("Constructor: Component is being created");
    this.state = { count: 0 };
  }

  componentDidMount() {
    console.log("componentDidMount: Component mounted");
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("componentDidUpdate: Component updated");
    console.log("Previous count:", prevState.count);
    console.log("Current count:", this.state.count);
  }

  componentWillUnmount() {
    console.log("componentWillUnmount: Component removed");
  }

  render() {
    console.log("Render: Component rendering");
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increase
        </button>
      </div>
    );
  }
}

export default LifeCycleDemo;
// This file demonstrates the lifecycle methods of a React class component.
// The LifeCycleDemo component logs messages to the console at different stages of the component's lifecycle:
// - The constructor initializes the state and logs a message when the component is created.
// - The componentDidMount method logs a message when the component is mounted to the DOM.
// - The componentDidUpdate method logs messages whenever the component updates, showing the previous and current count.
// - The componentWillUnmount method logs a message when the component is about to be removed from the DOM.
// The render method displays the current count and provides a button to increment the count when clicked.