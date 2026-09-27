import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_URL}/api/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        fullName,
                        email,
                        username,
                        password,
                        role
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            alert("Account created successfully!");

            // Redirect to Login page after successful registration
            navigate("/login");

        } catch (error) {
            console.error("Registration error:", error);
            alert("Unable to connect to server.");
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                {/* Left Side */}
                <div className="auth-intro">

                    <div className="auth-logo">
                        <i className="fa-solid fa-briefcase"></i>
                        <span>Smart Job Portal</span>
                    </div>

                    <h1>
                        Start Your
                        <span> Career Journey.</span>
                    </h1>

                    <p>
                        Create your account and discover opportunities
                        that match your skills, interests, and career goals.
                    </p>

                    <div className="auth-points">

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Personalized job recommendations
                        </div>

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Discover relevant career opportunities
                        </div>

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Connect with top recruiters
                        </div>

                    </div>

                </div>

                {/* Right Side */}
                <div className="auth-card">

                    <div className="auth-heading">
                        <h2>Create Account</h2>
                        <p>Join Smart Job Portal today</p>
                    </div>

                    <form onSubmit={handleRegister}>

                        {/* Full Name */}
                        <div className="auth-input">

                            <label>Full Name</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-user"></i>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) =>
                                        setFullName(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Email */}
                        <div className="auth-input">

                            <label>Email</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-envelope"></i>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Username */}
                        <div className="auth-input">

                            <label>Username</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-at"></i>

                                <input
                                    type="text"
                                    placeholder="Create a username"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Password */}
                        <div className="auth-input">

                            <label>Password</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-lock"></i>

                                <input
                                    type="password"
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Register As */}
                        <div className="auth-input">

                            <label>Register As</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-users"></i>

                                <select
                                    value={role}
                                    onChange={(e) =>
                                        setRole(e.target.value)
                                    }
                                    required
                                >

                                    <option value="">
                                        Select your role
                                    </option>

                                    <option value="student">
                                        Job Seeker / Student
                                    </option>

                                    <option value="recruiter">
                                        Recruiter
                                    </option>

                                </select>

                            </div>

                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="auth-button"
                        >
                            Create Account
                        </button>

                    </form>

                    <div className="auth-divider">
                        <span>OR</span>
                    </div>

                    <p className="auth-switch">

                        Already have an account?

                        <a href="/login">
                            {" "}Login
                        </a>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;