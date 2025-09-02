import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Christy Methila",
      designation: "Software Engineer",
      department: "IT",
      isActive: true,
    },
    {
      id: 2,
      name: "Meena R",
      designation: "HR Executive",
      department: "HR",
      isActive: false,
    },
    {
      id: 3,
      name: "Jabez S",
      designation: "Team Lead",
      department: "Operations",
      isActive: true,
    },
  ]);

  // Promote handler (callback)
  const handlePromote = (id) => {
    setEmployees((prevEmployees) =>
      prevEmployees.map((emp) =>
        emp.id === id
          ? { ...emp, designation: "Senior " + emp.designation }
          : emp
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-50 to-blue-50 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-indigo-800 mb-8">
        👩‍💼 Employee Directory
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            {...employee}
            onPromote={() => handlePromote(employee.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
