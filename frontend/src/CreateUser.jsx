import "./css/CreateUser.css";
import { useState } from "react";

function CreateUser({ onBack }) {
  const [formData, setFormData] = useState({
    id_number: "",
    password: "",
    confirm_password: "",
    email: "",
    first_name: "",
    last_name: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // simple check for matching passwords
      if (formData.password !== formData.confirm_password) {
        alert("Passwords do not match!");
        return;
      }

      const response = await fetch("http://localhost:5000/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("Server response: ", data);

      if (response.ok) {
        alert("User created successfully!");
        onBack(); // Go back to login after signup
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server");
    }
  };

  return (
    <div id="main-page">
      <div className="landing-page">
        <img src="/assets/attnlg2 (1).png" alt="" />
        <h1>
          Employee <span>Management System</span>
        </h1>
      </div>
      <div className="login-page create-user-page">
        <h2 className="create-user-head">Create New User</h2>
        <form onSubmit={handleSubmit}>
          <div className="names-section">
            <div className="names">
              <p>First Name</p>
              <p>Last Name</p>
            </div>
            <div className="nameInputs">
              <input
                type="text"
                name="first_name"
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="last_name"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="create-user-center-section">
            <p className="id-label">Id Number</p>
            <input
              type="text"
              name="id_number"
              className="id-input"
              onChange={handleChange}
              required
            />

            <p className="email-label">Email</p>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              onChange={handleChange}
              required
            />

            <p className="password-label">Password</p>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              onChange={handleChange}
              required
            />

            <p className="confirm-password-label">Confirm Password</p>
            <input
              type="password"
              name="confirm_password"
              placeholder="Confirm password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="buttons">
            <button type="submit" className="sign-in">
              Sign Up
            </button>
            <button type="reset" className="reset">
              Reset
            </button>
          </div>

          <button onClick={onBack} type="button" className="back-to-login">
            <img src="/assets/icons8_Back_To_25px.png" alt="" /> Back to Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateUser;
