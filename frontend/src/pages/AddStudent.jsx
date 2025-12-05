import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    contact_no: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("http://127.0.0.1:8000/api/students", student);
    navigate("/");
  };

  return (
        <div style={{ padding: 40 }}>
    <div className="container">
        <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white">
                <h2 className="h4 mb-0">Add Student</h2>
            </div>
            <div className="card-body p-4">
                <form onSubmit={submit}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label fw-semibold">Name</label>
                        <input 
                        name="name" 
                        placeholder="Name" 
                        onChange={handleChange} 
                        className="form-control form-control-lg"
                        id="name"
                        />
                    </div>
                    
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label fw-semibold">Email</label>
                        <input 
                        name="email" 
                        placeholder="Email" 
                        onChange={handleChange} 
                        className="form-control form-control-lg"
                        id="email"
                        />
                    </div>
                    
                    <div className="mb-4">
                        <label htmlFor="contact_no" className="form-label fw-semibold">Contact No</label>
                        <input 
                        name="contact_no" 
                        placeholder="Contact No" 
                        onChange={handleChange} 
                        className="form-control form-control-lg"
                        id="contact_no"
                        />
                    </div>
                    
                    <div className="d-grid">
                        <button 
                        type="submit" 
                        className="btn btn-primary btn-lg fw-semibold py-2"
                        >
                        Save Student
                        </button>
                        <a href="/">Back</a>
                    </div>
                </form>
            </div>
            </div>
        </div>
        </div>
    </div>
    </div>
  );
}

export default AddStudent;