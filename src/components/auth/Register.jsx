import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import AuthService from "../../services/AuthService";
import UserService from "../../services/UserService";

export default function Register() {
    const nav = useNavigate();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [semester, setSemester] = useState("");
    const [password, setPassword] = useState("");

    async function submitForm(e) {
        e.preventDefault();

        try {
            // Create Firebase Authentication Account
            await AuthService.registerUser(email, password);

            // Save User Details in Firestore
            let payload = {
                name,
                email,
                phone,
                course,
                semester,
                profileImage: "",
                userType: "student"
            };

            await UserService.add(payload);

            toast.success("Registration Successful");
            nav("/login");
        } catch (err) {
            console.log(err);
            toast.error(err.message || "An error occurred during registration");
        }
    }

    return (
        <>
            <div className="container-fluid bg-light min-vh-100 d-flex align-items-center">
                <div className="container">
                    <div className="row shadow rounded-4 overflow-hidden bg-white">

                        {/* Left Side */}
                        <div
                            className="col-md-5 text-white p-5 d-flex flex-column justify-content-center"
                            style={{
                                background: "linear-gradient(135deg, #6f42c1, #8e44ad)"
                            }}
                        >
                            <h1 className="fw-bold mb-3">Create Your Account</h1>

                            <p className="fs-5">
                                Join <b>Findora</b> and help reunite lost items with their owners.
                            </p>

                            <div className="mt-4">
                                <h5>✔ Secure Registration</h5>
                                <h5>✔ Fast Login</h5>
                                <h5>✔ Campus Lost & Found</h5>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="col-md-7 p-5">

                            <h2 className="fw-bold text-center mb-4">
                                Register
                            </h2>

                            <form onSubmit={submitForm}>

                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Full Name"
                                    onChange={(e) => setName(e.target.value)}
                                />

                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Contact Number"
                                    onChange={(e) => setPhone(e.target.value)}
                                />

                                <input
                                    type="email"
                                    className="form-control mb-3"
                                    placeholder="Email"
                                    onChange={(e) => setEmail(e.target.value)}
                                />

                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Course"
                                    onChange={(e) => setCourse(e.target.value)}
                                />

                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    placeholder="Semester"
                                    onChange={(e) => setSemester(e.target.value)}
                                />

                                <input
                                    type="password"
                                    className="form-control mb-4"
                                    placeholder="Password"
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button
                                    className="btn btn-primary w-100"
                                    type="submit"
                                >
                                    Register
                                </button>

                            </form>

                            <p className="text-center mt-3">
                                Already have an account?
                                <a href="/login" className="ms-2">
                                    Login
                                </a>
                            </p>

                        </div>

                    </div>
                </div>
            </div>
        </>

        // <>
        //     {/* Single Page Header */}
        //     <div className="container-fluid page-header py-5">
        //         <h1 className="text-center text-white display-6">Register</h1>
        //         <ol className="breadcrumb justify-content-center mb-0">
        //             <li className="breadcrumb-item"><a href="#">Home</a></li>
        //             <li className="breadcrumb-item"><a href="#">Pages</a></li>
        //             <li className="breadcrumb-item active text-white">Register</li>
        //         </ol>
        //     </div>

        //     <div className="d-flex justify-content-center mt-5">
        //         <div className="col-lg-7">
        //             <form onSubmit={submitForm}>
        //                 <input
        //                     type="text"
        //                     className="w-100 form-control border-0 py-3 mb-4"
        //                     placeholder="Enter Your Name"
        //                     value={name}
        //                     onChange={(e) => setName(e.target.value)}
        //                     required
        //                 />

        //                 <input
        //                     type="tel"
        //                     className="w-100 form-control border-0 py-3 mb-4"
        //                     placeholder="Enter Contact Number"
        //                     value={phone}
        //                     onChange={(e) => setPhone(e.target.value)}
        //                 />

        //                 <input
        //                     type="email"
        //                     className="w-100 form-control border-0 py-3 mb-4"
        //                     placeholder="Enter Email"
        //                     value={email}
        //                     onChange={(e) => setEmail(e.target.value)}
        //                     required
        //                 />

        //                 <input
        //                     type="text"
        //                     className="w-100 form-control border-0 py-3 mb-4"
        //                     placeholder="Enter Course"
        //                     value={course}
        //                     onChange={(e) => setCourse(e.target.value)}
        //                 />

        //                 <input
        //                     type="text"
        //                     className="w-100 form-control border-0 py-3 mb-4"
        //                     placeholder="Enter Semester"
        //                     value={semester}
        //                     onChange={(e) => setSemester(e.target.value)}
        //                 />

        //                 <input
        //                     type="password"
        //                     className="w-100 form-control border-0 py-3 mb-4"
        //                     placeholder="Enter Password"
        //                     value={password}
        //                     onChange={(e) => setPassword(e.target.value)}
        //                     required
        //                 />

        //                 <button
        //                     className="w-100 btn form-control border-secondary py-3 bg-white text-primary"
        //                     type="submit"
        //                 >
        //                     Register
        //                 </button>
        //             </form>
        //         </div>
        //     </div>
        // </>
    );
}