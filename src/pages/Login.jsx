import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    // Get previously remembered login ID
    const savedLoginId = localStorage.getItem("rememberedLoginId");

    const [loginId, setLoginId] = useState(savedLoginId || "");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student");
    const [rememberMe, setRememberMe] = useState(
        savedLoginId ? true : false
    );

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        loginId,
                        password,
                        role
                    })
                }
            );

            const data = await response.json();

            // Login failed
            if (!response.ok) {
                alert(data.message);
                return;
            }

            // Save logged-in user
            localStorage.setItem(
                "currentUser",
                JSON.stringify(data.user)
            );

            // Remember email / username
            if (rememberMe) {
                localStorage.setItem(
                    "rememberedLoginId",
                    loginId
                );
            } else {
                localStorage.removeItem("rememberedLoginId");
            }

            alert("Login successful!");

            // Role-based navigation
            if (data.user.role === "recruiter") {
                navigate("/recruiter-dashboard");
            } else {
                navigate("/student-dashboard");
            }

        } catch (error) {
            console.error("Login error:", error);
            alert("Unable to connect to server.");
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                {/* LEFT SIDE */}
                <div className="auth-intro">

                    <div className="auth-logo">
                        <i className="fa-solid fa-briefcase"></i>
                        <span>Smart Job Portal</span>
                    </div>

                    <h1>
                        Welcome
                        <span> Back.</span>
                    </h1>

                    <p>
                        Login to your account and continue your
                        career journey with Smart Job Portal.
                    </p>

                    <div className="auth-points">

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Find relevant job opportunities
                        </div>

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Get personalized recommendations
                        </div>

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Connect with recruiters
                        </div>

                    </div>

                </div>


                {/* RIGHT SIDE */}
                <div className="auth-card">

                    <div className="auth-heading">
                        <h2>Login</h2>

                        <p>
                            Welcome back to Smart Job Portal
                        </p>
                    </div>


                    <form onSubmit={handleLogin}>

                        {/* EMAIL / USERNAME */}
                        <div className="auth-input">

                            <label>
                                Email / Username
                            </label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-user"></i>

                                <input
                                    type="text"
                                    placeholder="Enter your email or username"
                                    value={loginId}
                                    onChange={(e) =>
                                        setLoginId(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}
                        <div className="auth-input">

                            <label>
                                Password
                            </label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-lock"></i>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>


                        {/* ROLE */}
                        <div className="auth-input">

                            <label>
                                Login As
                            </label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-user"></i>

                                <select
                                    value={role}
                                    onChange={(e) =>
                                        setRole(e.target.value)
                                    }
                                    required
                                >

                                    <option value="student">
                                        Job Seeker / Student
                                    </option>

                                    <option value="recruiter">
                                        Recruiter
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* REMEMBER ME */}
                        <div className="remember-me">

                            <label>

                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) =>
                                        setRememberMe(e.target.checked)
                                    }
                                />

                                <span>
                                    Remember Me
                                </span>

                            </label>

                        </div>


                        {/* LOGIN BUTTON */}
                        <button
                            type="submit"
                            className="auth-button"
                        >
                            Login
                        </button>

                    </form>


                    <div className="auth-divider">
                        <span>OR</span>
                    </div>


                    <p className="auth-switch">

                        Don't have an account?

                        <a href="/register">
                            {" "}Create Account
                        </a>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;