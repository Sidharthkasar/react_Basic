import { useState } from "react";

function EventHandling() {
  //onChange
    const [name, setName] = useState("");
  const handleChange = (e) => {
    setName(e.target.value);
  };
  //onSubimt 
    const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh
    alert("Form Submitted");
  };
  
  //onMouseOver
    const handleHover = () => {
    console.log("Mouse is over the box");
  };

  //onKeyDown
    const handleKeyDown = (e) => {
    console.log("Key pressed:", e.key);
  };
  const handleFocus = () => {
    console.log("Input focused");
  };

  const handleBlur = () => {
    console.log("Input blurred");
  };
    return (
    <div>
    
      <h1>Event Handling</h1>
        <button onClick={() => alert("Button clicked!")}>
            Click Me
        </button>
        <br /><br />

        <input type="text" onChange={handleChange} />
        <p>Name: {name}</p>

        <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter name" />
        <button type="submit">Submit</button>
        </form>
            <div onMouseOver={handleHover}
      style={{ width: "200px", height: "100px", background: "lightblue" }}>
      Hover Me
    </div>
         <input type="text" onKeyDown={handleKeyDown} placeholder="Type something"/>
        <input type="text" onFocus={handleFocus} placeholder="Click here" />
        <input
      type="text"
      onBlur={handleBlur}
      placeholder="Click outside"
    />
    </div>
    );
}
export default EventHandling;