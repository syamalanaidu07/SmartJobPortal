import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        // After login, go to Student Dashboard
        navigate("/student-dashboard");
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
                        Find Your
                        <span> Dream Career.</span>
                    </h1>

                    <p>
                        Connect with the right opportunities using
                        intelligent job matching and personalized
                        recommendations.
                    </p>

                    <div className="auth-points">

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Smart job recommendations
                        </div>

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Personalized career opportunities
                        </div>

                        <div>
                            <i className="fa-solid fa-circle-check"></i>
                            Easy and secure access
                        </div>

                    </div>

                </div>


                {/* Right Side */}
                <div className="auth-card">

                    <div className="auth-heading">
                        <h2>Welcome Back!</h2>
                        <p>Login to continue to your account</p>
                    </div>


                    {/* Login Form */}
                    <form onSubmit={handleLogin}>

                        <div className="auth-input">

                            <label>Email</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-envelope"></i>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />

                            </div>

                        </div>


                        <div className="auth-input">

                            <label>Password</label>

                            <div className="input-wrapper">

                                <i className="fa-solid fa-lock"></i>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    required
                                />

                            </div>

                        </div>


                        <div className="auth-options">

                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <a href="#">
                                Forgot Password?
                            </a>

                        </div>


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
                        <a href="/register"> Register</a>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;