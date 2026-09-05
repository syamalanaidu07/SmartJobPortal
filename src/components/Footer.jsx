function Footer() {
    return (
        <footer>

            <div className="footer-container">

                {/* About */}
                <div>
                    <h2>Smart Job Portal</h2>

                    <p>
                        An AI-powered platform connecting
                        talented professionals with the right
                        career opportunities.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3>Quick Links</h3>

                    <ul>
                        <li>
                            <a href="#home">Home</a>
                        </li>

                        <li>
                            <a href="#features">Features</a>
                        </li>

                        <li>
                            <a href="#jobs">Jobs</a>
                        </li>

                        <li>
                            <a href="#about">About</a>
                        </li>

                        <li>
                            <a href="#contact">Contact</a>
                        </li>
                    </ul>
                </div>

                {/* For Job Seekers */}
                <div>
                    <h3>For Job Seekers</h3>

                    <ul>
                        <li>
                            <a href="#">Browse Jobs</a>
                        </li>

                        <li>
                            <a href="#">Create Profile</a>
                        </li>

                        <li>
                            <a href="#">Career Advice</a>
                        </li>
                    </ul>
                </div>

                {/* For Recruiters */}
                <div>
                    <h3>For Recruiters</h3>

                    <ul>
                        <li>
                            <a href="#">Post a Job</a>
                        </li>

                        <li>
                            <a href="#">Find Candidates</a>
                        </li>

                        <li>
                            <a href="#">Recruiter Dashboard</a>
                        </li>
                    </ul>
                </div>

            </div>

            <hr />

            <p className="copyright">
                © 2026 Smart Job Portal. All Rights Reserved.
            </p>

        </footer>
    );
}

export default Footer;