import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard";
import "./App.css";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const employees = [
    { id: 1, name: "Ravi Kumar", role: "Frontend Developer", email: "ravi@example.com" },
    { id: 2, name: "Priya Sharma", role: "Backend Developer", email: "priyaa@example.com" },
    { id: 3, name: "nandhini", role: "UI/UX Designer", email: "nandhini@example.com" },
    { id: 4, name: "Rakshiya", role: "Project Manager", email: "rakshiyaa@example.com" },
    { id: 5, name: "Ramya", role: "React Developer", email: "ramya@example.com" },
    { id: 6, name: " Kumar", role: "Frontend Developer", email: "kumar@example.com" },
    { id: 7, name: "Priya", role: "Backend Developer", email: "priya@example.com" },
    { id: 8, name: "  Raja Esakki", role: "UI/UX Designer", email: "raji@example.com" },
    { id: 9, name: "Rams", role: "Project Manager", email: "rams@example.com" },
    { id: 10, name: "Sandhya", role: "React Developer", email: "sandhya@example.com" },
  ];

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>👩‍💼 Employee Directory</h1>
      <input
        type="text"
        placeholder="🔍 Search by name or role..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="card-container">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((emp) => (
            <EmployeeCard key={emp.id} employee={emp} />
          ))
        ) : (
          <p className="no-results">No employees found 🚫</p>
        )}
      </div>
    </div>
  );
};

export default App;
