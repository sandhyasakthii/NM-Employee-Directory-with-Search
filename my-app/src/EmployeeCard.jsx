import React from "react";
import "./App.css";

const EmployeeCard = ({ employee }) => {
  return (
    <div className="card">
      <h3>{employee.name}</h3>
      <p>{employee.role}</p>
      <p className="email">{employee.email}</p>
    </div>
  );
};

export default EmployeeCard;
