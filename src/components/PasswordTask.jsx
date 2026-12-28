import { useState } from "react";

function PasswordTask() {

  // Store password
  const [password, setPassword] = useState("");

  // Store visibility status
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-container">

      <h3>Password Visibility</h3>

      <input
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Enter your password"
      />

      <button
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "Hide Password" : "Show Password"}
      </button>

      {!password && (
        <p style={{ color: "red" }}>
          Password cannot be empty.
        </p>
      )}

      {password && (
        <p style={{ color: "green" }}>
          Password entered successfully.
        </p>
      )}

    </div>
  );
}

export default PasswordTask;