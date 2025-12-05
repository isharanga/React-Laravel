import React from 'react'
import axios from 'axios'
import { useEffect,useState } from 'react'
import { Link } from 'react-router-dom'

function StudentList() {

        const [students, setStudents] = useState([]);

        useEffect(() => {
            loadStudents();
        }, []);

        const loadStudents = async () => {
            const res = await axios.get(`http://127.0.0.1:8000/api/students`);
            setStudents(res.data);
        };


        const deleteStudent = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this student?");

        if (!confirmDelete) {
            return;
        }

        await axios.delete(`http://127.0.0.1:8000/api/students/${id}`);
        loadStudents();
        };


  return (
        <div style={{ padding: 40 }}>
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Student List</h2>
            <Link to="/add">
                <button className="btn btn-primary btn-lg fw-semibold">
                <i className="bi bi-plus-circle me-2"></i>
                Add Student
                </button>
            </Link>
            </div>

            <div className="card shadow-lg border-0">
            <div className="card-body p-0">
                <div className="table-responsive">
                <table className="table table-hover mb-0" style={{ marginTop: 20 }}>
                    <thead className="table-primary">
                    <tr>
                        <th className="py-3 px-4 fw-semibold">Name</th>
                        <th className="py-3 px-4 fw-semibold">Email</th>
                        <th className="py-3 px-4 fw-semibold">Contact No</th>
                        <th className="py-3 px-4 fw-semibold">Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {students.map((st) => (
                        <tr key={st.id} className="align-middle">
                        <td className="py-3 px-4">{st.name}</td>
                        <td className="py-3 px-4">{st.email}</td>
                        <td className="py-3 px-4">{st.contact_no}</td>
                        <td className="py-3 px-4">
                            <div className="d-flex gap-2">
                            <Link to={`/edit/${st.id}`}>
                                <button className="btn btn-outline-primary btn-sm fw-semibold">
                                <i className="bi bi-pencil-square me-1"></i>
                                Edit
                                </button>
                            </Link>
                            <button 
                                onClick={() => deleteStudent(st.id)} 
                                className="btn btn-outline-danger btn-sm fw-semibold"
                            >
                                <i className="bi bi-trash me-1"></i>
                                Delete
                            </button>
                            </div>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                </div>
            </div>
            </div>
        </div>
        </div>
  )
}

export default StudentList;