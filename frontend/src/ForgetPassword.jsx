import "./css/forgetPassword.css";

function forgetPassword({ onBack }) {
  return (
    <div id="main-page">
      <div className="landing-page">
        <img src="/assets/attnlg2 (1).png" alt="" />
        <h1>
          Employee <span>Management System</span>
        </h1>
      </div>
      <div className="login-page create-user-page">
        <h2 className="create-user-head" style={{textDecoration:"underLine", fontSize:"45px", fontWeight:"400", letterSpacing:"2px", marginTop:"50px"}}>Reset Password</h2>

        <div className="create-user-center-section">
          <p className="id-label">Id Number</p>
          <input type="text" className="id-input" />

          <p className="email-label">Email</p>
          <input type="email" placeholder="Enter email" />

          <p className="password-label">Password</p>
          <input type="password" placeholder="Enter password" />

          <p className="confirm-password-label"> Confirm Password</p>
          <input type="password" placeholder="Enter password" />
        </div>
        <div className="buttons">
          <button className="sign-in">Submit</button>
          <button className="reset">Reset</button>
        </div>

        <button onClick={onBack} className="back-to-login">
          <img src="/assets/icons8_Back_To_25px.png" alt="" /> Back to Login
        </button>
      </div>
    </div>
  );
}

export default forgetPassword;
