import { useState, useEffect } from "react";

function ConditionalExample() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("user"); // user or admin
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState(3);

  // Fake loading effect
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  // 1️⃣ Using IF statement (outside JSX)
  if (loading) {
    return <h2>Loading... ⏳</h2>;
  }

  return (
    <div>
      <h1>Conditional Rendering Demo</h1>

      {/* 2️⃣ Ternary Operator */}
      <h2>
        {isLoggedIn ? "Welcome Back 👋" : "Please Login 🔐"}
      </h2>

      {/* 3️⃣ Logical AND (&&) */}
      {isLoggedIn && (
        <p>You have successfully logged in.</p>
      )}

      {/* 4️⃣ Multiple Conditions (Nested Ternary) */}
      <h3>
        {isLoggedIn
          ? role === "admin"
            ? "Admin Dashboard 🛠"
            : "User Dashboard 👤"
          : "No Access ❌"}
      </h3>

      {/* 5️⃣ AND operator for notifications */}
      {notifications > 0 && (
        <p>You have {notifications} new notifications 🔔</p>
      )}

      {/* Buttons */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>

      <button onClick={() => setRole(role === "admin" ? "user" : "admin")}>
        Toggle Role
      </button>

      <button onClick={() => setNotifications(1)}>
        Clear Notifications
      </button>
    </div>
  );
}

export default ConditionalExample;