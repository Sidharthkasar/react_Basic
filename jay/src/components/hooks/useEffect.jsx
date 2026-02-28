import { useEffect, useState } from "react";

function Timer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(time + 1);
    }, 2000);

    return () => clearInterval(id); // Cleanup the interval on component unmount or when time changes
  }, [time]);

  return <h2>Time: {time}</h2>;
}

export default Timer;
// This file demonstrates the use of the useEffect hook to 
// manage side effects in a functional component.
// The Timer component initializes a time state variable to 0 and sets up an interval that increments the time every second.
// The useEffect hook is used to set up the interval and also to clean it up when
// the component unmounts or when the time variable changes. 
// The current time is displayed in an h2 element.