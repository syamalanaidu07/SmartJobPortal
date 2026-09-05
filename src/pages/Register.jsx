import "./Register.css";

function Register() {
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

                    <form>

                        {/* Full Name */}
                        <div className="auth-input">
                            <label>Full Name</label>

                            <div className="input-wrapper">
                                <i className="fa-solid fa-user"></i>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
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
                                    required
                                />
                            </div>
                        </div>


                        {/* Register As */}
                        <div className="auth-input">
                            <label>Register As</label>

                            <div className="input-wrapper">
                                <i className="fa-solid fa-users"></i>

                                <select required>
                                    <option value="">
                                        Select your role
                                    </option>

                                    <option value="jobseeker">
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
                        <a href="/login"> Login</a>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;