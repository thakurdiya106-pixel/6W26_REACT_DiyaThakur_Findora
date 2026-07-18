import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import AuthService from "../../services/AuthService";

export default function Login() {

    const nav = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function submitForm(e) {
        e.preventDefault();

        try {

            await AuthService.loginUser(email, password);

            toast.success("Login Successful");

            nav("/dashboard");

        } catch (err) {

            console.log(err);
            toast.error("Invalid Email or Password");

        }
    }

    return (
        <>

            {/* Single Page Header */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">
                    Login
                </h1>

                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>

                    <li className="breadcrumb-item">
                        <a href="#">Pages</a>
                    </li>

                    <li className="breadcrumb-item active text-white">
                        Login
                    </li>
                </ol>
            </div>

            <div className="d-flex justify-content-center mt-5">

                <div className="col-lg-7">

                    <form onSubmit={submitForm}>

                        <input
                            type="email"
                            className="w-100 form-control border-0 py-3 mb-4"
                            placeholder="Enter Your Email"
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            className="w-100 form-control border-0 py-3 mb-4"
                            placeholder="Enter Your Password"
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            className="w-100 btn form-control border-secondary py-3 bg-white text-primary"
                            type="submit"
                        >
                            Login
                        </button>

                    </form>

                </div>

            </div>

        </>
    );
}