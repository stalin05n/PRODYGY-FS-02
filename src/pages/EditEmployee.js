import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const EditEmployee = () => {
  const [emp, setEmp] = useState({ name: '', email: '', position: '', salary: '' });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchEmp = async () => {
      const token = localStorage.getItem('auth-token');
      const res = await axios.get('http://localhost:5000/api/employees', {
        headers: { 'x-auth-token': token }
      });
      const found = res.data.find(e => e._id === id);
      if (found) setEmp(found);
    };
    fetchEmp();
  }, [id]);

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('auth-token');
      await axios.put(`http://localhost:5000/api/employees/${id}`, emp, {
        headers: { 'x-auth-token': token }
      });
      toast.success('Updated successfully');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
      toast.error('Update failed');
    }
  };

  return (
    <div className="container mt-5">
      <ToastContainer />
      <div className="card shadow p-4">
        <h4>Edit Employee</h4>
        <form onSubmit={handleUpdate}>
          <input type="text" name="name" value={emp.name} className="form-control mb-3" onChange={handleChange} />
          <input type="email" name="email" value={emp.email} className="form-control mb-3" onChange={handleChange} />
          <input type="text" name="position" value={emp.position} className="form-control mb-3" onChange={handleChange} />
          <input type="number" name="salary" value={emp.salary} className="form-control mb-3" onChange={handleChange} />
          <button className="btn btn-warning">Update</button>
        </form>
      </div>
    </div>
  );
};

export default EditEmployee;
