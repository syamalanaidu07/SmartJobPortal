import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./StudentDashboard.css";
import { API_URL } from "../api";

function StudentDashboard() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        fullName: "",
        email: "",
        college: "",
        degree: "",
        graduationYear: "",
        location: "",
        phone: "",
        resumeName: "",
        skills: ""
    });

    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [recommendedJobs, setRecommendedJobs] = useState([]);
    const [profileViews, setProfileViews] = useState(0);
    const [loading, setLoading] = useState(true);

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const studentEmail =
        currentUser?.email ||
        currentUser?.user?.email ||
        "";

    const studentName =
        profile.fullName ||
        currentUser?.fullName ||
        currentUser?.user?.fullName ||
        "Student";

    useEffect(() => {
        if (!studentEmail) {
            setLoading(false);
            return;
        }

        const fetchDashboardData = async () => {
            try {
                // FETCH PROFILE
                const profileResponse = await fetch(
                    `${API_URL}/api/profile/${encodeURIComponent(
                        studentEmail
                    )}`
                );

                if (profileResponse.ok) {
                    const profileData =
                        await profileResponse.json();

                    if (profileData.profile) {
                        setProfile(profileData.profile);
                    }
                }

                // FETCH APPLICATIONS
                const applicationsResponse = await fetch(
                    `${API_URL}/api/applications/${encodeURIComponent(
                        studentEmail
                    )}`
                );

                if (applicationsResponse.ok) {
                    const applicationsData =
                        await applicationsResponse.json();

                    setApplications(
                        applicationsData.applications || []
                    );
                }

                // FETCH SAVED JOBS
                const savedResponse = await fetch(
                    `${API_URL}/api/saved-jobs/${encodeURIComponent(
                        studentEmail
                    )}`
                );

                if (savedResponse.ok) {
                    const savedData =
                        await savedResponse.json();

                    setSavedJobs(
                        savedData.savedJobs || []
                    );
                }

                // FETCH JOBS
                const jobsResponse = await fetch(
                    `${API_URL}/api/jobs`
                );

                if (jobsResponse.ok) {
                    const jobsData =
                        await jobsResponse.json();

                    setRecommendedJobs(
                        (jobsData.jobs || []).slice(0, 3)
                    );
                }

                // PROFILE VIEWS
                setProfileViews(0);

            } catch (error) {
                console.error(
                    "Dashboard data error:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

    }, [studentEmail]);

    const shortlistedCount =
        applications.filter(
            (application) =>
                application.status === "Shortlisted"
        ).length;

    const calculateProfileCompletion = () => {
        const fields = [
            profile.fullName,
            profile.email,
            profile.college,
            profile.degree,
            profile.graduationYear,
            profile.location,
            profile.phone,
            profile.resumeName,
            profile.skills
        ];

        const completedFields = fields.filter(
            (field) =>
                field !== undefined &&
                field !== null &&
                String(field).trim() !== ""
        ).length;

        return Math.round(
            (completedFields / fields.length) * 100
        );
    };

    const profileCompletion =
        calculateProfileCompletion();

    if (loading) {
        return (
            <div className="student-dashboard">
                <div className="dashboard-content">
                    <h2>
                        Loading dashboard...
                    </h2>
                </div>
            </div>
        );
    }

    return (
        <div className="student-dashboard">

            <header className="dashboard-header">

                <div className="dashboard-logo">
                    <i className="fa-solid fa-briefcase"></i>

                    <span>
                        Smart Job Portal
                    </span>
                </div>

                <div className="dashboard-user">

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

                        <strong>
                            {studentName}
                        </strong>

                        <span>
                            Student
                        </span>

                    </div>

                </div>

            </header>

            <div className="dashboard-layout">

                <aside className="dashboard-sidebar">

                    <nav>

                        <Link
                            to="/student-dashboard"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-gauge"></i>

                            <span>
                                Student Dashboard
                            </span>
                        </Link>

                        <Link
                            to="/student-profile"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-user"></i>

                            <span>
                                My Profile
                            </span>
                        </Link>

                        <Link
                            to="/find-jobs"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-magnifying-glass"></i>

                            <span>
                                Find Jobs
                            </span>
                        </Link>

                        <Link
                            to="/recommended-jobs"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-wand-magic-sparkles"></i>

                            <span>
                                Recommended Jobs
                            </span>
                        </Link>

                        <Link
                            to="/applications"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-file-lines"></i>

                            <span>
                                My Applications
                            </span>
                        </Link>

                        <Link
                            to="/saved-jobs"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-bookmark"></i>

                            <span>
                                Saved Jobs
                            </span>
                        </Link>

                        <Link
                            to="/settings"
                            className="sidebar-link"
                        >
                            <i className="fa-solid fa-gear"></i>

                            <span>
                                Settings
                            </span>
                        </Link>

                    </nav>

                    <div className="sidebar-bottom">

                        <Link
                            to="/login"
                            className="sidebar-link logout-link"
                        >
                            <i className="fa-solid fa-right-from-bracket"></i>

                            <span>
                                Logout
                            </span>
                        </Link>

                    </div>

                </aside>

                <main className="dashboard-content">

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

                    <section className="dashboard-stats">

                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-paper-plane"></i>
                            </div>

                            <div>
                                <span>
                                    Applications
                                </span>

                                <strong>
                                    {applications.length}
                                </strong>
                            </div>

                        </div>

                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-bookmark"></i>
                            </div>

                            <div>
                                <span>
                                    Saved Jobs
                                </span>

                                <strong>
                                    {savedJobs.length}
                                </strong>
                            </div>

                        </div>

                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-user-check"></i>
                            </div>

                            <div>
                                <span>
                                    Shortlisted
                                </span>

                                <strong>
                                    {shortlistedCount}
                                </strong>
                            </div>

                        </div>

                        <div className="stat-card">

                            <div className="stat-icon">
                                <i className="fa-solid fa-eye"></i>
                            </div>

                            <div>
                                <span>
                                    Profile Views
                                </span>

                                <strong>
                                    {profileViews}
                                </strong>
                            </div>

                        </div>

                    </section>

                    <section className="dashboard-section">

                        <div className="section-heading">

                            <div>

                                <h2>
                                    Recommended Jobs
                                </h2>

                                <p>
                                    Jobs currently available from recruiters.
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

                            {recommendedJobs.length > 0 ? (

                                recommendedJobs.map(
                                    (job) => (

                                        <div
                                            className="job-card"
                                            key={job._id}
                                        >

                                            <div className="job-icon">
                                                <i className="fa-solid fa-building"></i>
                                            </div>

                                            <div className="job-details">

                                                <h3>
                                                    {job.title}
                                                </h3>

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

                                                    {Array.isArray(job.skills)
                                                        ? job.skills.join(", ")
                                                        : job.skills}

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

                                    )
                                )

                            ) : (

                                <div className="no-applications-dashboard">

                                    <p>
                                        No jobs available yet.
                                    </p>

                                    <Link to="/find-jobs">
                                        Find Jobs
                                    </Link>

                                </div>

                            )}

                        </div>

                    </section>

                    <section className="dashboard-section">

                        <div className="section-heading">

                            <div>

                                <h2>
                                    Recent Applications
                                </h2>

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

                                applications
                                    .slice(0, 3)
                                    .map(
                                        (application) => (

                                            <div
                                                className="application-card"
                                                key={application._id}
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

                                                        {application.date
                                                            ? new Date(
                                                                application.date
                                                            ).toLocaleDateString(
                                                                "en-US",
                                                                {
                                                                    month: "short",
                                                                    day: "numeric",
                                                                    year: "numeric"
                                                                }
                                                            )
                                                            : "N/A"}

                                                    </strong>

                                                </div>

                                                <span
                                                    className={`application-status ${
                                                        (
                                                            application.status ||
                                                            "Applied"
                                                        )
                                                            .toLowerCase()
                                                            .replace(" ", "-")
                                                    }`}
                                                >
                                                    {application.status ||
                                                        "Applied"}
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

                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${profileCompletion}%`
                                    }}
                                ></div>

                            </div>

                            <span className="progress-text">

                                {profileCompletion}% Complete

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