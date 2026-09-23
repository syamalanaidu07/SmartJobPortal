import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecruiterDashboard.css";

function RecruiterDashboard() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([
        {
            id: 1,
            title: "Software Developer",
            location: "Hyderabad",
            applicants: 24,
            status: "Active",
        },
        {
            id: 2,
            title: "Frontend Developer",
            location: "Bangalore",
            applicants: 18,
            status: "Active",
        },
        {
            id: 3,
            title: "Data Analyst",
            location: "Hyderabad",
            applicants: 12,
            status: "Closed",
        },
    ]);

    const totalApplicants = jobs.reduce(
        (total, job) => total + job.applicants,
        0
    );

    const activeJobs = jobs.filter(
        (job) => job.status === "Active"
    ).length;

    const handleLogout = () => {
        navigate("/login");
    };

    return (
        <div className="recruiter-dashboard">

            {/* ================= SIDEBAR ================= */}
            <aside className="recruiter-sidebar">

                {/* Logo */}
                <div className="recruiter-logo">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>Smart Job Portal</span>
                </div>

                {/* Recruiter Profile */}
                <button
    className="recruiter-profile"
    onClick={() => navigate("/recruiter-settings")}
>
    <div className="recruiter-avatar">
        <i className="fa-solid fa-building"></i>
    </div>

    <div>
        <h3>Recruiter</h3>
        <p>Company Account</p>
    </div>
</button>

                {/* Navigation */}
                <nav className="recruiter-nav">

                    {/* Dashboard */}
                    <button
                        className="recruiter-nav-link active"
                        onClick={() =>
                            navigate("/recruiter-dashboard")
                        }
                    >
                        <i className="fa-solid fa-gauge"></i>
                        <span>Dashboard</span>
                    </button>

                    {/* Post a Job */}
                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/post-job")
                        }
                    >
                        <i className="fa-solid fa-plus"></i>
                        <span>Post a Job</span>
                    </button>

                    {/* Manage Jobs */}
                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/manage-jobs")
                        }
                    >
                        <i className="fa-solid fa-briefcase"></i>
                        <span>Manage Jobs</span>
                    </button>

                    {/* Applicants */}
                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/applicants")
                        }
                    >
                        <i className="fa-solid fa-users"></i>
                        <span>Applicants</span>
                    </button>

                    {/* Shortlisted */}
                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/shortlisted")
                        }
                    >
                        <i className="fa-solid fa-star"></i>
                        <span>Shortlisted</span>
                    </button>

                    {/* Settings */}
                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/recruiter-settings")
                        }
                    >
                        <i className="fa-solid fa-gear"></i>
                        <span>Settings</span>
                    </button>

                </nav>

                {/* Logout */}
                <button
                    className="recruiter-logout"
                    onClick={handleLogout}
                >
                    <i className="fa-solid fa-right-from-bracket"></i>
                    <span>Logout</span>
                </button>

            </aside>


            {/* ================= MAIN CONTENT ================= */}
            <main className="recruiter-main">

                {/* Header */}
                <header className="recruiter-header">

                    <div>
                        <h1>Recruiter Dashboard</h1>

                        <p>
                            Manage your job postings and find the right
                            candidates.
                        </p>
                    </div>

                    <div className="recruiter-header-icon">
                        <i className="fa-solid fa-building"></i>
                    </div>

                </header>


                {/* ================= STATISTICS ================= */}
                <section className="recruiter-stats">

                    {/* Jobs Posted */}
                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">
                            <i className="fa-solid fa-briefcase"></i>
                        </div>

                        <div>
                            <p>Jobs Posted</p>
                            <h2>{jobs.length}</h2>
                        </div>

                    </div>


                    {/* Total Applicants */}
                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">
                            <i className="fa-solid fa-users"></i>
                        </div>

                        <div>
                            <p>Total Applicants</p>
                            <h2>{totalApplicants}</h2>
                        </div>

                    </div>


                    {/* Active Jobs */}
                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">
                            <i className="fa-solid fa-circle-check"></i>
                        </div>

                        <div>
                            <p>Active Jobs</p>
                            <h2>{activeJobs}</h2>
                        </div>

                    </div>


                    {/* Shortlisted */}
                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">
                            <i className="fa-solid fa-star"></i>
                        </div>

                        <div>
                            <p>Shortlisted</p>
                            <h2>8</h2>
                        </div>

                    </div>

                </section>


                {/* ================= QUICK ACTIONS ================= */}
                <section className="recruiter-quick-section">

                    <div className="recruiter-section-heading">

                        <div>
                            <h2>Quick Actions</h2>

                            <p>
                                Manage your recruitment activities.
                            </p>
                        </div>

                    </div>


                    <div className="recruiter-actions">

                        {/* Post a Job */}
                        <button
                            className="recruiter-action-card"
                            onClick={() =>
                                navigate("/post-job")
                            }
                        >
                            <div className="action-icon">
                                <i className="fa-solid fa-plus"></i>
                            </div>

                            <div>
                                <h3>Post a Job</h3>

                                <p>
                                    Create a new job opportunity.
                                </p>
                            </div>
                        </button>


                        {/* View Applicants */}
                        <button
                            className="recruiter-action-card"
                            onClick={() =>
                                navigate("/applicants")
                            }
                        >
                            <div className="action-icon">
                                <i className="fa-solid fa-users"></i>
                            </div>

                            <div>
                                <h3>View Applicants</h3>

                                <p>
                                    Review candidates who applied.
                                </p>
                            </div>
                        </button>


                        {/* Manage Jobs */}
                        <button
                            className="recruiter-action-card"
                            onClick={() =>
                                navigate("/manage-jobs")
                            }
                        >
                            <div className="action-icon">
                                <i className="fa-solid fa-list-check"></i>
                            </div>

                            <div>
                                <h3>Manage Jobs</h3>

                                <p>
                                    Update or close your job postings.
                                </p>
                            </div>
                        </button>

                    </div>

                </section>


                {/* ================= RECENT JOBS ================= */}
                <section className="recruiter-jobs-section">

                    <div className="recruiter-section-heading">

                        <div>
                            <h2>Recent Job Postings</h2>

                            <p>
                                Overview of your latest job postings.
                            </p>
                        </div>

                        <button
                            className="view-all-jobs"
                            onClick={() =>
                                navigate("/manage-jobs")
                            }
                        >
                            View All
                        </button>

                    </div>


                    <div className="recruiter-jobs-list">

                        {jobs.map((job) => (

                            <div
                                className="recruiter-job-card"
                                key={job.id}
                            >

                                <div className="recruiter-job-icon">
                                    <i className="fa-solid fa-briefcase"></i>
                                </div>


                                <div className="recruiter-job-details">

                                    <h3>{job.title}</h3>

                                    <p>
                                        <i className="fa-solid fa-location-dot"></i>
                                        {job.location}
                                    </p>

                                </div>


                                <div className="recruiter-applicants">

                                    <strong>
                                        {job.applicants}
                                    </strong>

                                    <span>
                                        Applicants
                                    </span>

                                </div>


                                <span
                                    className={`recruiter-job-status ${
                                        job.status.toLowerCase()
                                    }`}
                                >
                                    {job.status}
                                </span>


                                <button
                                    className="recruiter-view-btn"
                                    onClick={() =>
                                        alert(
                                            `Job: ${job.title}\nLocation: ${job.location}\nApplicants: ${job.applicants}\nStatus: ${job.status}`
                                        )
                                    }
                                >
                                    View
                                </button>

                            </div>

                        ))}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default RecruiterDashboard;