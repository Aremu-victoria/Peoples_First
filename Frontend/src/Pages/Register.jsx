import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    mdaName: "",
    sector: "",
    registrationNumber: "",
    headOfMDA: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:4500/register", formData);
      if (response.status === 201) {
        setError("");
        navigate('/login');
      } else {
        setError(response.data.message || "Registration failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Network error");
    }
    setLoading(false);
  };

  return (
    <>

      <div className="container-fluid mx-auto position-relative d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', background: '#f8f9fa' }}>
        <div className="card shadow p-4 w-50">
          <div className="text-center mb-3">
            <h3 className="mt-2">Register MDA</h3>
          </div>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
              <label>MDA Name</label>
              <input
                type="text"
                className="form-control"
                name="mdaName"
                value={formData.mdaName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Sector</label>
              <select
                className="form-control"
                name="sector"
                value={formData.sector}
                onChange={handleChange}
                required
              >
                <option value="">Select Sector</option>
                <option value="Health">Health</option>
                <option value="Education">Education</option>
                <option value="Finance">Finance</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Transportation">Transportation</option>
                <option value="Environment">Environment</option>
                <option value="Technology">Technology</option>
                <option value="Housing">Housing</option>
                <option value="Defense">Defense</option>
                <option value="Justice">Justice</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label>Registration Number</label>
              <input
                type="text"
                className="form-control"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Head of MDA</label>
              <input
                type="text"
                className="form-control"
                name="headOfMDA"
                value={formData.headOfMDA}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Phone</label>
              <input
                type="tel"
                className="form-control"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12 mb-3">
              <label>Address</label>
              <input
                type="text"
                className="form-control"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="btn w-100 register-submit-btn" 
            style={{ backgroundColor: '#03346c', color: '#fff' }} 
            disabled={loading}
          >
            {loading ? <span className="spinner-border spinner-border-sm"></span> : 'Register'}
          </button>
          <div className="text-center mt-3">
            <small>Already have an account? <a href="/login" className="text-decoration-none">Sign in here</a></small>
          </div>
        </form>
      </div>
    </div>
  </>
  );
};

export default Register;

