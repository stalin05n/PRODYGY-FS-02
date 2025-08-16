import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const AddEmployee = () => {
  const [emp, setEmp] = useState({ name: '', email: '', position: '', salary: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('auth-token');
      await axios.post('http://localhost:5000/api/employees', emp, {
        headers: { 'x-auth-token': token }
      });
      toast.success('Employee added');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
      toast.error('Error adding employee');
    }
  };

  return (
    <div className="container mt-5">
      <ToastContainer />
      <div className="card shadow p-4">
        <h4>Add Employee</h4>
        <form onSubmit={handleAdd}>
          <input type="text" name="name" placeholder="Name" className="form-control mb-3" onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" className="form-control mb-3" onChange={handleChange} />
          <input type="text" name="position" placeholder="Position" className="form-control mb-3" onChange={handleChange} />
          <input type="number" name="salary" placeholder="Salary" className="form-control mb-3" onChange={handleChange} />
          <button className="btn btn-primary">Add</button>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
