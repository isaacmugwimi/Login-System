import "./css/HomePage.css";

function HomePage({ user, onLogout }) {
  return (
    <div className="homepage">
      {/* Top Navigation */}
      <header className="homepage-header">
        <h1>
          Employee <span>Management System</span>
        </h1>
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </header>

      {/* User Info Section */}
      <section className="user-info">
        <h2>
          Welcome {user.first_name} {user.last_name} 🎉
        </h2>
        <p>
          <strong>ID:</strong> {user.id_number}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </section>

      {/* Main Content */}
      <main className="homepage-main">
        <h2>Dashboard</h2>
        <p>Select an option below to get started:</p>

        <div className="homepage-cards">
          <div className="card">
            <img src="/assets/icons8_user_64.png" alt="Users" />
            <h3>Manage Employees</h3>
            <p>Add, edit or remove employees</p>
            <button className="card-btn">Go</button>
          </div>

          <div className="card">
            <img src="/assets/icons8_attendance_64.png" alt="Attendance" />
            <h3>Attendance Records</h3>
            <p>View and manage attendance</p>
            <button className="card-btn">Go</button>
          </div>

          <div className="card">
            <img src="/assets/icons8_settings_64.png" alt="Settings" />
            <h3>Settings</h3>
            <p>System configurations</p>
            <button className="card-btn">Go</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
