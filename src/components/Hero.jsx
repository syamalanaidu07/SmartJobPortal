function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-content">

                <span className="tag">
                    AI Powered Job Portal
                </span>

                <h1>
                    Find Your Dream Job
                    <br />
                    with Smart Technology
                </h1>

                <p>
                    AI-powered platform that connects talented
                    professionals with their dream careers
                    through intelligent matching.
                </p>

                <div className="hero-buttons">

                    {/* Anyone can find jobs */}
                    <a
                        href="/find-jobs"
                        className="primary-btn"
                    >
                        Find Jobs
                    </a>

                    {/* Recruiter login required */}
                    <a
                        href="/login?role=recruiter"
                        className="secondary-btn"
                    >
                        Post a Job
                    </a>

                </div>

            </div>

            <div className="hero-image">
                <img
                    src="/ai-image.jpg"
                    alt="AI Job Portal"
                />
            </div>

        </section>
    );
}

export default Hero;