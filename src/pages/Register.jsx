import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();

    const RegisterSchema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string().min(6, "Password too short").required("Password is required"),
    });

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        try {
            const newUser = { ...values, role: "user" };
            await axios.post("http://localhost:5000/users", newUser);
            alert("Registered successfully! Please login.");
            resetForm();
            navigate("/login");
        } catch (err) {
            console.error("Registration error:", err);
        }
        setSubmitting(false);
    };

    return (
        <div className="container mt-5">
            <h2>Register</h2>
            <Formik
                initialValues={{ name: "", email: "", password: "" }}
                validationSchema={RegisterSchema}
                onSubmit={handleSubmit}
            >
                {({ isSubmitting }) => (
                    <Form>
                        <div className="mb-3">
                            <label>Name</label>
                            <Field type="text" name="name" className="form-control" />
                            <ErrorMessage name="name" component="div" className="text-danger" />
                        </div>
                        <div className="mb-3">
                            <label>Email</label>
                            <Field type="email" name="email" className="form-control" />
                            <ErrorMessage name="email" component="div" className="text-danger" />
                        </div>
                        <div className="mb-3">
                            <label>Password</label>
                            <Field type="password" name="password" className="form-control" />
                            <ErrorMessage name="password" component="div" className="text-danger" />
                        </div>
                        <button type="submit" className="btn btn-success" disabled={isSubmitting}>
                            {isSubmitting ? "Registering..." : "Register"}
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default Register;
