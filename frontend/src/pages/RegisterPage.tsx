import React from "react";
import "./RegisterPage.css";

const RegisterPage: React.FC = () => {
  return (
    <div className="register-background">
      <div className="register-box">
        <h2>Join Our Library</h2>
        <p className="subtitle">Create your account to access books & resources</p>
        <form>
          <div className="input-group">
            <input type="text" placeholder="Full Name" required />
          </div>
          <div className="input-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <input type="text" placeholder="Library ID" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Confirm Password" required />
          </div>
          <button type="submit">Register</button>
        </form>
        <p className="login-text">
          Already a member? <a href="#">Login</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
