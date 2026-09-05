import "./Features.css";

function Features() {
    return (
        <section className="features" id="features">

            <div className="section-title">
                <h2>Our Features</h2>
                <p>Everything you need to build your career</p>
            </div>

            <div className="feature-container">

                <div className="feature-card">
                    <i className="fa-solid fa-user-graduate"></i>
                    <h3>Student Dashboard</h3>
                    <p>
                        Manage your profile, skills, applications,
                        and career progress in one place.
                    </p>
                </div>

                <div className="feature-card">
                    <i className="fa-solid fa-building"></i>
                    <h3>Recruiter Dashboard</h3>
                    <p>
                        Post jobs, find talented candidates,
                        and manage applications easily.
                    </p>
                </div>

                <div className="feature-card">
                    <i className="fa-solid fa-robot"></i>
                    <h3>AI Job Recommendation</h3>
                    <p>
                        Get personalized job recommendations
                        based on your skills and interests.
                    </p>
                </div>

            </div>

        </section>
    );
}

export default Features;