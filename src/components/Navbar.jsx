function Navbar() {
    return (
        <header>
            <nav className="navbar">

                <div className="logo">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>Smart Job Portal</span>
                </div>

                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#jobs">Jobs</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                <div className="auth-buttons">

                    <a href="/login" className="login-btn">
                        Login
                    </a>

                    <a href="/register" className="register-btn">
                        Register
                    </a>

                </div>

            </nav>
        </header>
    );
}

export default Navbar;