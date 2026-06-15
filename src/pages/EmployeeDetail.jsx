import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function EmployeeDetail() {
  const { id } = useParams();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const isAdmin =
    currentUser?.name === "admin" && currentUser?.password === "admin";

  if (!isAdmin) {
    return <h1>Access Denied</h1>;
  }

  const employees = useSelector((state) => state.employee.employees);

  const singleEmployee = employees.find(
    (employee) => employee.id === Number(id),
  );

  if (!singleEmployee) {
    return <h1>Employee Not Found</h1>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Employee Detail</h1>

        <div className="space-y-3">
          <p>
            <span className="font-semibold">ID:</span> {singleEmployee.id}
          </p>

          <p>
            <span className="font-semibold">Name:</span> {singleEmployee.name}
          </p>

          <p>
            <span className="font-semibold">Email:</span> {singleEmployee.email}
          </p>

          <p>
            <span className="font-semibold">Department:</span>{" "}
            {singleEmployee.dept}
          </p>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetail;
