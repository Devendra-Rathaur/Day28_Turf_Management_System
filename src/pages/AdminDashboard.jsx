import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const AdminDashboard = () => {
    const [turfs, setTurfs] = useState([]);
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTurfs();
        fetchBookings();
    }, []);

    const fetchTurfs = async () => {
        try {
            const res = await axios.get("http://localhost:5000/turfs");
            setTurfs(res.data);
        } catch (err) {
            console.error("Error fetching turfs:", err);
        }
    };

    const fetchBookings = async () => {
        try {
            const res = await axios.get("http://localhost:5000/bookings");
            setBookings(res.data);
        } catch (err) {
            console.error("Error fetching bookings:", err);
        }
    };

    const deleteTurf = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/turfs/${id}`);
            fetchTurfs();
        } catch (err) {
            console.error("Error deleting turf:", err);
        }
    };

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="container mt-4">
            <h2>Admin Dashboard</h2>

            <nav className="mb-4">
                <button
                    className="btn btn-primary me-2"
                    onClick={() => navigate("/edit-turf")}
                >
                    Add Turf
                </button>
                <button className="btn btn-danger" onClick={logout}>
                    Logout
                </button>
            </nav>

            <h4>Manage Turfs</h4>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Location</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {turfs.map((turf) => (
                        <tr key={turf.id}>
                            <td>{turf.title}</td>
                            <td>{turf.location}</td>
                            <td>₹{turf.price}</td>
                            <td>
                                <Link
                                    to={`/edit-turf/${turf.id}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteTurf(turf.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h4 className="mt-4">View Bookings</h4>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Turf</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map((b, i) => (
                        <tr key={i}>
                            <td>{b.userName}</td>
                            <td>{b.turfTitle}</td>
                            <td>{b.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminDashboard;
