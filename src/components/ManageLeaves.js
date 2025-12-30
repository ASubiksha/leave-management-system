import React, { useState } from "react";
import './ManageLeaves.css';

function ManageLeaves() {
  const [leaves, setLeaves] = useState([
    { id: 1, name: "Subiksha", from: "2025-06-20", to: "2025-06-22", status: "Pending" },
    { id: 2, name: "Vijay", from: "2025-07-01", to: "2025-07-03", status: "Approved" },
  ]);

  const updateStatus = (id, newStatus) => {
    const updatedLeaves = leaves.map(leave => 
      leave.id === id ? { ...leave, status: newStatus } : leave
    );
    setLeaves(updatedLeaves);
  };

  return (
    <div className="dashboard-main">
      <h2>Manage Leaves</h2>
      <table className="leave-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.name}</td>
              <td>{leave.from}</td>
              <td>{leave.to}</td>
              <td>{leave.status}</td>
              <td>
                <button onClick={() => updateStatus(leave.id, "Approved")}>Approve</button>
                <button onClick={() => updateStatus(leave.id, "Rejected")}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageLeaves;
