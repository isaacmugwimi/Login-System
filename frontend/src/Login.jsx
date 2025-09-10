import "./css/Login.css";
import { useState } from "react";
import CreateUser from "./CreateUser";
import ForgetPassword from "./ForgetPassword";
import HomePage from "./HomePage";
function Login() {
  //
  const [user,setUser]=useState(null)
  const [loginData, setLoginData] = useState({
    id_number: "",
    password: "",
  });
  //
  //
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    //
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      // method: "POST" → tells server it’s a POST request.

      // headers → specifies that request body is JSON.

      // body: JSON.stringify(loginData) → converts the loginData object (your form state) into a JSON string.
      // Example: if user typed id_number: "12345" and password: "secret", then body =

      // { "id_number": "12345", "password": "secret" }

      const data = await response.json();
      if (response.ok) {
        // alert("Login Succesful!\n Welcome: ", data.user.first_name);
        setUser(data.user)
        setShowHomePage(true);
      } else {
        alert(data.message);
      }
      //
    } catch (error) {
      console.error(error);
      alert("Error Connecting to Server");
    }
  };

  // const [statevalue, setStateFunction] = useState(initial State Value);
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showHomePage, setShowHomePage] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  if (showCreateUser) {
    return <CreateUser onBack={() => setShowCreateUser(false)} />;
  }

  if (showForgotPassword) {
    return <ForgetPassword onBack={() => setShowForgotPassword(false)} />;
  }

  if (showHomePage) {
    return <HomePage user={user} onLogout={() => setShowHomePage(false)} />;
  }

  const toggleVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="login-container">
      {/* Foreground content */}
      <section id="main-page">
        <div className="landing-page">
          <img src="/assets/attnlg2 (1).png" alt="" />
          <h1>
            Employee <span>Management System</span>
          </h1>
        </div>
        <div className="login-page">
          <div className="social-icons">
            <div className="icon twitter"></div>
            <div className="icon facebook"></div>
            <div className="icon instagram"></div>
            <div className="icon youtube"></div>
            <div className="icon gmail icon-gmail"></div>
          </div>
          <h3 className="connect-with-us">Connect with us on</h3>
          <div className="loging-page-details">
            <img
              className="login-page-image"
              src="/assets/icons8_User_Shield_100px.png"
              alt=""
            />
            <p className="id-no-label">Id Number </p>
            <div className="id-number-input">
              <img src="/assets/icons8_Male_User_35px.png" alt="" />
              <input
                type="text"
                placeholder="Enter your ID Number"
                name="id_number"
                onChange={handleLoginChange}
              />
            </div>

            <p className="password-label">Password</p>
            <div className="password-number-input">
              <img src="/assets/icons8_Lock_35px.png" alt="" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                name="password"
                onChange={handleLoginChange}
                className="password-field"
              />

              <img
                src={showPassword ? "/assets/eye.svg" : "/assets/eye-off.svg"}
                alt="toggle visibility"
                onClick={toggleVisibility}
                className="password-image"
              />
            </div>

            <div className="forgot-password-section">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  setShowForgotPassword(true);
                }}
              >
                Forgot password
              </a>
            </div>

            <button className="login-button" onClick={handleLogin}>
              Login
            </button>

            <p className="or-part">
              ---------------------------or---------------------------
            </p>
            <a
              href="#"
              target="_blank"
              className="create-user"
              onClick={(e) => {
                e.preventDefault();
                setShowCreateUser(true);
              }}
            >
              Create New User
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Login;
