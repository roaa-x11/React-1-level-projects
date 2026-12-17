import AdvanceUserCard from "./Task 20/components/AdvancUserCard";
import UserInfo from "./Task 20/components/UserInfo";
import LoginStatus from "./Task 20/components/LoginStatus";
import avatartwo from "./assets/avatartwo.jpg";

function AppTask20() {
  const userData = {
    name: "Roaa",
    age: 24,
    email: "roaa11111@gmail.com",
  };

  const employeeData = {
    name: "Rana",
    age: 30,
    jobTitle: "Frontend Developer",
    image: avatartwo,
  };

  return (
    <div className="app">
      <header className="header">
        <h1>User Dashboard</h1>
        <p>React Practice Project</p>
      </header>

      <main className="main-content">
    
        <section className="section">
          <h2>User Information</h2>
          <UserInfo userData={userData} />
        </section>

      
        <section className="section">
          <h2>Advanced User Card</h2>
          <AdvanceUserCard userData={employeeData} />
        </section>

        
        <section className="section">
          <h2>Login Status</h2>
          <LoginStatus name="Roaa" isLoggedIn={false} />
        <LoginStatus name="Roaa" isLoggedIn={true} />
        </section>
      </main>
    </div>
  );
}

export default AppTask20;
