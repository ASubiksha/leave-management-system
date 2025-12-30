// StudentTablePage.js
import React, { useState } from 'react';
import './StudentTablePage.css';

const StudentTablePage = () => {
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  const students = [
    { regNo: "IT202101", name: "A. Subiksha", dept: "IT", year: "3" },
    { regNo: "CSE202102", name: "B. Rahul", dept: "CSE", year: "2" },
    { regNo: "ECE202103", name: "C. Priya", dept: "ECE", year: "3" },
    { regNo: "IT202104", name: "D. Karthik", dept: "IT", year: "2" },
  ];

  const filteredStudents = students.filter(student =>
    (selectedDept === 'All' || student.dept === selectedDept) &&
    (selectedYear === 'All' || student.year === selectedYear)
  );

  return (
    <div className="student-table-page">
      {/* Foreground wrapper */}
      <div className="student-content">
        <h2>Student Details</h2>

        <div className="filters">
          <select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
          </select>
          <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
            <option value="All">All Years</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>

        <table className="student-table">
          <thead>
            <tr>
              <th>Register No</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr key={index}>
                <td>{student.regNo}</td>
                <td>{student.name}</td>
                <td>{student.dept}</td>
                <td>{student.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTablePage;


