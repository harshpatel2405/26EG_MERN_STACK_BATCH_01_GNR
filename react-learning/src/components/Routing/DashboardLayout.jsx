import React from "react";
import { Link, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div>
      <h1>Student Management Dashboard</h1>

      <nav>
        <Link to="/dashboard">Home</Link> 
        <Link to="/dashboard/students">Students</Link> 
        <Link to="/dashboard/courses">Courses</Link>
      </nav>

      <hr />

      {/* Child Routes will be displayed here */}
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
