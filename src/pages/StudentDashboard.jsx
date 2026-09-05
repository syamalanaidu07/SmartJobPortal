import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        fullName: "",
        email: "",
        skills: ""
    });

    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);

    useEffect(() => {
        // Load student profile
        const savedProfile = localStorage.getItem("studentProfile");

        if (savedProfile) {
            setProfile(JSON.parse(savedProfile));
        }

        // Load applications
        const savedApplications =
            localStorage.getItem("applications");

        if (savedApplications) {
            setApplications(JSON.parse(savedApplications));
        }

        // Load saved jobs
        const savedJobsData =
            localStorage.getItem("savedJobs");

        if (savedJobsData) {
            setSavedJobs(JSON.parse(savedJobsData));
        }
    }, []);

    const studentName = profile.fullName || "Student";

    // Calculate shortlisted applications
    const shortlistedCount = applications.filter(
        (application) =>
            application.status === "Shortlisted"
    ).length;

    const recommendedJobs = [
        {
            title: "Software Developer",
            company: "Infosys",
            location: "Hyderabad",
            type: "Full Time",
            skills: "Java, React, JavaScript"
        },
        {
            title: "Data Analyst",
            company: "TCS",
            location: "Hyderabad",
            type: "Full Time",
            skills: "Python, SQL, Tableau"
        },
        {
            title: "Python Developer",
            company: "Wipro",
            location: "Bangalore",
            type: "Full Time",
            skills: "Python, Flask, SQL"
        }
    ];

    return (
        <div className="student-dashboard">

            {/* Header */}
            <header className="dashboard-header">

                <div className="dashboard-logo">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>Smart Job Portal</span>
                </div>

                <div className="dashboard-user">

                    {/* Profile Icon */}
                    <div
                        className="user-avatar"
                        onClick={() =>
                            navigate("/student-profile")
                        }
                        title="My Profile"
                    >
                        <i className="fa-solid fa-user"></i>
                    </div>

                    <div className="user-info">
                        <strong>{studentName}</strong>
                        <span>Student</span>
                    </div>

                </div>

            </header>


            {/* Dashboard Layout */}
            <div className="dashboard-layout">

                {/* Sidebar */}
                <aside className="dashboard-sidebar">

                    <nav>

                        <Link
                            to="/student-dashboard"
                            className="sidebar-link active"
                        >
                            <i className="fa-solid fa-chart-line"></i>
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            to="/student-profile"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-user"></i>
                            <span>My Profile</span>
                        </Link>

                        <Link
                            to="/find-jobs"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <span>Find Jobs</span>
                        </Link>

                        <Link
                            to="/recommended-jobs"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-wand-magic-sparkles"></i>
                            <span>Recommended Jobs</span>
                        </Link>

                        <Link
                            to="/applications"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-file-lines"></i>
                            <span>My Applications</span>
                        </Link>

                        <Link
                            to="/saved-jobs"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-bookmark"></i>
                            <span>Saved Jobs</span>
                        </Link>

                        <Link
                            to="/settings"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-gear"></i>
                            <span>Settings</span>
                        </Link>

                    </nav>


                    {/* Logout */}
                    <div className="sidebar-bottom">

                        <Link
                            to="/login"
                            className="sidebar-link logout-link"
                        >
                            <i className="fa-solid fa-right-from-bracket"></i>
                            <span>Logout</span>
                        </Link>

                    </div>

                </aside>


                {/* Main Content */}
                <main className="dashboard-content">

                    {/* Welcome */}
                    <section className="dashboard-welcome">

                        <div>

                            <p className="dashboard-label">
                                STUDENT DASHBOARD
                            </p>

                            <h1>
                                Welcome back, {studentName}! 👋
                            </h1>

                            <p>
                                Find the right opportunities and
                                take the next step in your career.
                            </p>

                        </div>

                        <div className="welcome-icon">
                            <i className="fa-solid fa-graduation-cap"></i>
                        </div>

                    </section>


                    {/* Statistics */}
                    <section className="dashboard-stats">

                        {/* Applications */}
                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-paper-plane"></i>
                            </div>

                            <div>
                                <span>Applications</span>
                                <strong>
                                    {applications.length}
                                </strong>
                            </div>

                        </div>


                        {/* Saved Jobs */}
                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-bookmark"></i>
                            </div>

                            <div>
                                <span>Saved Jobs</span>
                                <strong>
                                    {savedJobs.length}
                                </strong>
                            </div>

                        </div>


                        {/* Shortlisted */}
                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-user-check"></i>
                            </div>

                            <div>
                                <span>Shortlisted</span>
                                <strong>
                                    {shortlistedCount}
                                </strong>
                            </div>

                        </div>


                        {/* Profile Views */}
                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-eye"></i>
                            </div>

                            <div>
                                <span>Profile Views</span>
                                <strong>24</strong>
                            </div>

                        </div>

                    </section>


                    {/* Recommended Jobs */}
                    <section className="dashboard-section">

                        <div className="section-heading">

                            <div>

                                <h2>Recommended Jobs</h2>

                                <p>
                                    Jobs selected based on your
                                    profile and skills.
                                </p>

                            </div>

                            <Link
                                to="/recommended-jobs"
                                className="view-all"
                            >
                                View All
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>

                        </div>


                        <div className="job-list">

                            {recommendedJobs.map((job, index) => (

                                <div
                                    className="job-card"
                                    key={index}
                                >

                                    <div className="job-icon">
                                        <i className="fa-solid fa-building"></i>
                                    </div>


                                    <div className="job-details">

                                        <h3>{job.title}</h3>

                                        <p className="job-company">
                                            {job.company}
                                        </p>

                                        <div className="job-meta">

                                            <span>
                                                <i className="fa-solid fa-location-dot"></i>
                                                {job.location}
                                            </span>

                                            <span>
                                                <i className="fa-solid fa-clock"></i>
                                                {job.type}
                                            </span>

                                        </div>

                                        <div className="job-skills">
                                            {job.skills}
                                        </div>

                                    </div>


                                    <div className="job-actions">

                                        <button
                                            className="save-job"
                                            onClick={() =>
                                                navigate("/saved-jobs")
                                            }
                                        >
                                            <i className="fa-regular fa-bookmark"></i>
                                        </button>

                                        <button
                                            className="apply-job"
                                            onClick={() =>
                                                navigate("/find-jobs")
                                            }
                                        >
                                            Apply Now
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </section>


                    {/* Recent Applications */}
                    <section className="dashboard-section">

                        <div className="section-heading">

                            <div>

                                <h2>Recent Applications</h2>

                                <p>
                                    Track the jobs you have applied for.
                                </p>

                            </div>

                            <Link
                                to="/applications"
                                className="view-all"
                            >
                                View All
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>

                        </div>


                        <div className="applications-list">

                            {applications.length > 0 ? (

                                applications.slice(0, 3).map(
                                    (application, index) => (

                                        <div
                                            className="application-card"
                                            key={index}
                                        >

                                            <div className="application-icon">
                                                <i className="fa-solid fa-building"></i>
                                            </div>


                                            <div className="application-details">

                                                <h3>
                                                    {application.job}
                                                </h3>

                                                <p>
                                                    {application.company}
                                                </p>

                                            </div>


                                            <div className="application-date">

                                                <span>
                                                    Applied on
                                                </span>

                                                <strong>
                                                    {application.date}
                                                </strong>

                                            </div>


                                            <span
                                                className={`application-status ${
                                                    application.status
                                                        .toLowerCase()
                                                        .replace(" ", "-")
                                                }`}
                                            >
                                                {application.status}
                                            </span>

                                        </div>

                                    )
                                )

                            ) : (

                                <div className="no-applications-dashboard">

                                    <p>
                                        No applications yet.
                                    </p>

                                    <Link to="/find-jobs">
                                        Find Jobs
                                    </Link>

                                </div>

                            )}

                        </div>

                    </section>


                    {/* Profile Completion */}
                    <section className="profile-completion">

                        <div className="completion-icon">
                            <i className="fa-solid fa-user-pen"></i>
                        </div>

                        <div className="completion-content">

                            <h3>
                                Complete your profile
                            </h3>

                            <p>
                                A complete profile helps us provide
                                better job recommendations.
                            </p>

                            <div className="progress-bar">
                                <div className="progress-fill"></div>
                            </div>

                            <span className="progress-text">
                                70% Complete
                            </span>

                        </div>

                        <Link
                            to="/student-profile"
                            className="complete-profile-btn"
                        >
                            Complete Profile
                        </Link>

                    </section>

                </main>

            </div>

        </div>
    );
}

export default StudentDashboard;