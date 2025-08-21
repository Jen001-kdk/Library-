import React from "react";
import "./LoginPage.css";

const LoginPage: React.FC = () => {
  return (
    <div className="login-background">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to access your library account</p>
        <form>
          <div className="input-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>
          <button type="submit">Login</button>
        </form>
        <p className="extra-text">
          Don’t have an account? <a href="#">Register</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
