import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditTurf = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [turf, setTurf] = useState({ title: "", location: "", price: "" });

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5000/turfs/${id}`).then((res) => {
                setTurf(res.data);
            });
        }
    }, [id]);

    const handleChange = (e) => {
        setTurf({ ...turf, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            await axios.put(`http://localhost:5000/turfs/${id}`, turf);
        } else {
            await axios.post("http://localhost:5000/turfs", turf);
        }
        navigate("/admin");
    };

    return (
        <div className="container mt-4">
            <h2>{id ? "Edit Turf" : "Add Turf"}</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={turf.title}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
                <div className="mb-3">
                    <label>Location</label>
                    <input
                        type="text"
                        name="location"
                        value={turf.location}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
                <div className="mb-3">
                    <label>Price</label>
                    <input
                        type="number"
                        name="price"
                        value={turf.price}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    {id ? "Update Turf" : "Add Turf"}
                </button>
            </form>
        </div>
    );
};

export default EditTurf;
