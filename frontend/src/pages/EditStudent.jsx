import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditStudent() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        email: "",
        contact_no: ""
    });

    
    useEffect(() => {
        // axios.get(`http://localhost:8000/api/students/${id}`)
            axios.get(`http://127.0.0.1:8000/api/students/${id}`)

            .then(res => setStudent(res.data))
            .catch(err => console.error(err));
    }, [id]);


    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // axios.put(`http://localhost:8000/api/students/${id}`, student)
            axios.put(`http://127.0.0.1:8000/api/students/${id}`, student)

            .then(res => {
                alert(res.data.message);
                navigate("/");
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="container mt-5">
    <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
                <div className="card-header bg-primary text-white">
                    <h2 className="h4 mb-0">Edit Student</h2>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label fw-semibold">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-control form-control-lg"
                                value={student.name}
                                onChange={handleChange}
                                placeholder="Enter student name"
                            />
                        </div>
                        
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label fw-semibold">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-control form-control-lg"
                                value={student.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                            />
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="contact_no" className="form-label fw-semibold">Contact No</label>
                            <input
                                type="text"
                                id="contact_no"
                                name="contact_no"
                                className="form-control form-control-lg"
                                value={student.contact_no}
                                onChange={handleChange}
                                placeholder="Enter contact number"
                            />
                        </div>
                        
                        <div className="d-grid">
                            <button 
                                type="submit" 
                                className="btn btn-primary btn-lg fw-semibold py-2"
                            >
                                Update Student
                            </button>
                            <a href="/">Back</a>
                        </div>                       
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
    );
}

export default EditStudent;