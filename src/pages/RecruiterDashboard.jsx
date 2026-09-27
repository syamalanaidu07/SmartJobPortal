import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecruiterDashboard.css";
import { API_URL } from "../api";

function RecruiterDashboard() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const getCurrentUser = () => {
        try {
            const storedUser =
                localStorage.getItem("currentUser");

            if (!storedUser) {
                return null;
            }

            return JSON.parse(storedUser);

        } catch (error) {
            console.error(
                "Error reading current user:",
                error
            );

            return null;
        }
    };

    const currentUser = getCurrentUser();

    const recruiterEmail =
        currentUser?.email ||
        currentUser?.user?.email ||
        "";

    const recruiterName =
        currentUser?.fullName ||
        currentUser?.user?.fullName ||
        "Recruiter";

    const recruiterCompany =
        currentUser?.company ||
        currentUser?.user?.company ||
        "Company Account";

    // ==================================================
    // FETCH JOBS + APPLICATIONS
    // ==================================================

    useEffect(() => {

        const fetchRecruiterData = async () => {

            if (!recruiterEmail) {
                setJobs([]);
                setApplications([]);
                setLoading(false);
                return;
            }

            try {

                // FETCH RECRUITER JOBS

                const jobsResponse = await fetch(
                    `${API_URL}/api/jobs/recruiter/${encodeURIComponent(
                        recruiterEmail
                    )}`
                );

                const jobsData =
                    await jobsResponse.json();

                if (
                    jobsResponse.ok &&
                    jobsData.success
                ) {

                    setJobs(
                        jobsData.jobs || []
                    );

                } else {

                    console.error(
                        "Failed to fetch recruiter jobs:",
                        jobsData.message
                    );

                    setJobs([]);
                }

                // FETCH RECRUITER APPLICATIONS

                const applicationsResponse =
                    await fetch(
                        `${API_URL}/api/recruiter-applications/${encodeURIComponent(
                            recruiterEmail
                        )}`
                    );

                const applicationsData =
                    await applicationsResponse.json();

                if (
                    applicationsResponse.ok &&
                    applicationsData.success
                ) {

                    setApplications(
                        applicationsData.applications || []
                    );

                } else {

                    console.error(
                        "Failed to fetch recruiter applications:",
                        applicationsData.message
                    );

                    setApplications([]);
                }

            } catch (error) {

                console.error(
                    "Error fetching recruiter dashboard data:",
                    error
                );

                setJobs([]);
                setApplications([]);

            } finally {

                setLoading(false);
            }
        };

        fetchRecruiterData();

    }, [recruiterEmail]);

    // ==================================================
    // STATISTICS
    // ==================================================

    const totalApplicants =
        applications.length;

    const activeJobs =
        jobs.filter(
            (job) =>
                (job.status || "Active") !== "Closed"
        ).length;

    const shortlistedCount =
        applications.filter(
            (application) =>
                application.status === "Shortlisted"
        ).length;

    // ==================================================
    // ADD APPLICATION COUNTS TO EACH JOB
    // ==================================================

    const jobsWithCounts =
        jobs.map((job) => {

            const jobId =
                job._id ||
                job.id;

            const jobApplications =
                applications.filter(
                    (application) =>
                        String(
                            application.jobId
                        ) === String(jobId)
                );

            const jobShortlisted =
                jobApplications.filter(
                    (application) =>
                        application.status ===
                        "Shortlisted"
                );

            return {
                ...job,

                applicantsCount:
                    jobApplications.length,

                shortlistedCount:
                    jobShortlisted.length
            };
        });

    // ==================================================
    // LOGOUT
    // ==================================================

    const handleLogout = () => {

        localStorage.removeItem(
            "currentUser"
        );

        navigate("/login");
    };

    return (
        <div className="recruiter-dashboard">

            {/* ================= SIDEBAR ================= */}

            <aside className="recruiter-sidebar">

                <div className="recruiter-logo">

                    <i className="fa-solid fa-briefcase"></i>

                    <span>
                        Smart Job Portal
                    </span>

                </div>

                <button
                    className="recruiter-profile"
                    onClick={() =>
                        navigate(
                            "/recruiter-settings"
                        )
                    }
                >

                    <div className="recruiter-avatar">

                        <i className="fa-solid fa-building"></i>

                    </div>

                    <div>

                        <h3>
                            {recruiterName}
                        </h3>

                        <p>
                            {recruiterCompany}
                        </p>

                    </div>

                </button>

                <nav className="recruiter-nav">

                    <button
                        className="recruiter-nav-link active"
                        onClick={() =>
                            navigate(
                                "/recruiter-dashboard"
                            )
                        }
                    >

                        <i className="fa-solid fa-gauge"></i>

                        <span>
                            Dashboard
                        </span>

                    </button>

                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/post-job")
                        }
                    >

                        <i className="fa-solid fa-plus"></i>

                        <span>
                            Post a Job
                        </span>

                    </button>

                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/manage-jobs")
                        }
                    >

                        <i className="fa-solid fa-briefcase"></i>

                        <span>
                            Manage Jobs
                        </span>

                    </button>

                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/applicants")
                        }
                    >

                        <i className="fa-solid fa-users"></i>

                        <span>
                            Applicants
                        </span>

                    </button>

                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate("/shortlisted")
                        }
                    >

                        <i className="fa-solid fa-star"></i>

                        <span>
                            Shortlisted
                        </span>

                    </button>

                    <button
                        className="recruiter-nav-link"
                        onClick={() =>
                            navigate(
                                "/recruiter-settings"
                            )
                        }
                    >

                        <i className="fa-solid fa-gear"></i>

                        <span>
                            Settings
                        </span>

                    </button>

                </nav>

                <button
                    className="recruiter-logout"
                    onClick={handleLogout}
                >

                    <i className="fa-solid fa-right-from-bracket"></i>

                    <span>
                        Logout
                    </span>

                </button>

            </aside>

            {/* ================= MAIN CONTENT ================= */}

            <main className="recruiter-main">

                <header className="recruiter-header">

                    <div>

                        <h1>
                            Recruiter Dashboard
                        </h1>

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

                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">

                            <i className="fa-solid fa-briefcase"></i>

                        </div>

                        <div>

                            <p>
                                Jobs Posted
                            </p>

                            <h2>
                                {jobs.length}
                            </h2>

                        </div>

                    </div>

                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">

                            <i className="fa-solid fa-users"></i>

                        </div>

                        <div>

                            <p>
                                Total Applicants
                            </p>

                            <h2>
                                {totalApplicants}
                            </h2>

                        </div>

                    </div>

                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">

                            <i className="fa-solid fa-circle-check"></i>

                        </div>

                        <div>

                            <p>
                                Active Jobs
                            </p>

                            <h2>
                                {activeJobs}
                            </h2>

                        </div>

                    </div>

                    <div className="recruiter-stat-card">

                        <div className="recruiter-stat-icon">

                            <i className="fa-solid fa-star"></i>

                        </div>

                        <div>

                            <p>
                                Shortlisted
                            </p>

                            <h2>
                                {shortlistedCount}
                            </h2>

                        </div>

                    </div>

                </section>

                {/* ================= QUICK ACTIONS ================= */}

                <section className="recruiter-quick-section">

                    <div className="recruiter-section-heading">

                        <div>

                            <h2>
                                Quick Actions
                            </h2>

                            <p>
                                Manage your recruitment activities.
                            </p>

                        </div>

                    </div>

                    <div className="recruiter-actions">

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

                                <h3>
                                    Post a Job
                                </h3>

                                <p>
                                    Create a new job opportunity.
                                </p>

                            </div>

                        </button>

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

                                <h3>
                                    View Applicants
                                </h3>

                                <p>
                                    Review candidates who applied.
                                </p>

                            </div>

                        </button>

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

                                <h3>
                                    Manage Jobs
                                </h3>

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

                            <h2>
                                Recent Job Postings
                            </h2>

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

                        {loading ? (

                            <p>
                                Loading your job postings...
                            </p>

                        ) : jobsWithCounts.length === 0 ? (

                            <p>
                                You have not posted any jobs yet.
                            </p>

                        ) : (

                            jobsWithCounts.map(
                                (job) => {

                                    const jobStatus =
                                        job.status ||
                                        "Active";

                                    return (

                                        <div
                                            className="recruiter-job-card"
                                            key={
                                                job._id ||
                                                job.id
                                            }
                                        >

                                            <div className="recruiter-job-icon">

                                                <i className="fa-solid fa-briefcase"></i>

                                            </div>

                                            <div className="recruiter-job-details">

                                                <h3>
                                                    {job.title}
                                                </h3>

                                                <p>

                                                    <i className="fa-solid fa-location-dot"></i>

                                                    {job.location}

                                                </p>

                                            </div>

                                            <div className="recruiter-applicants">

                                                <strong>
                                                    {
                                                        job.applicantsCount
                                                    }
                                                </strong>

                                                <span>
                                                    Applicants
                                                </span>

                                            </div>

                                            <span
                                                className={`recruiter-job-status ${jobStatus
                                                    .toLowerCase()
                                                    .replace(
                                                        " ",
                                                        "-"
                                                    )}`}
                                            >
                                                {jobStatus}
                                            </span>

                                            <button
                                                className="recruiter-view-btn"
                                                onClick={() =>
                                                    navigate(
                                                        "/manage-jobs"
                                                    )
                                                }
                                            >
                                                View
                                            </button>

                                        </div>

                                    );

                                }
                            )

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default RecruiterDashboard;