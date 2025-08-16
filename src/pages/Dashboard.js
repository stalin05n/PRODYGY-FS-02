import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      const res = await axios.get('http://localhost:5000/api/employees', {
        headers: { 'x-auth-token': token }
      });
      setEmployees(res.data);
    } catch (err) {
      toast.error('Error fetching employees');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete?')) return;
    try {
      const token = localStorage.getItem('auth-token');
      await axios.delete(`http://localhost:5000/api/employees/${id}`, {
        headers: { 'x-auth-token': token }
      });
      toast.success('Employee deleted');
      fetchEmployees();
    } catch (err) {
      toast.error('Error deleting employee');
    }
  };

  const logout = () => {
    toast.info('Logged out');
    localStorage.removeItem('auth-token');
    navigate('/login');
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container mt-5">
      <ToastContainer />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>👥 Employee Dashboard</h3>
        <div>
          <button onClick={logout} className="btn btn-danger me-2">Logout</button>
          <Link to="/add" className="btn btn-success">Add Employee</Link>
        </div>
      </div>

      <div className="card shadow p-4">
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr><td colSpan="5" className="text-center">No employees found</td></tr>
            ) : (
              employees.map(emp => (
                <tr key={emp._id}>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.position}</td>
                  <td>₹ {emp.salary}</td>
                  <td>
                    <Link to={`/edit/${emp._id}`} className="btn btn-sm btn-primary me-2">Edit</Link>
                    <button onClick={() => handleDelete(emp._id)} className="btn btn-sm btn-danger">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
