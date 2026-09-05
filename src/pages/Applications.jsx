import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Applications.css";

function Applications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const savedApplications = localStorage.getItem("applications");

        if (savedApplications) {
            setApplications(JSON.parse(savedApplications));
        }
    }, []);

    const underReviewCount = applications.filter(
        (application) => application.status === "Under Review"
    ).length;

    const shortlistedCount = applications.filter(
        (application) => application.status === "Shortlisted"
    ).length;

    return (
        <div className="applications-page">

            <header className="applications-header">
                <div className="applications-header-content">

                    <div>
                        <h1>My Applications</h1>
                        <p>
                            Track the jobs you have applied for.
                        </p>
                    </div>

                    <button
                        className="back-dashboard"
                        onClick={() =>
                            navigate("/student-dashboard")
                        }
                    >
                        <i className="fa-solid fa-arrow-left"></i>
                        Dashboard
                    </button>

                </div>
            </header>


            <main className="applications-container">

                {/* Summary */}
                <div className="application-summary">

                    <div className="summary-card">
                        <i className="fa-solid fa-paper-plane"></i>

                        <div>
                            <h3>{applications.length}</h3>
                            <p>Total Applications</p>
                        </div>
                    </div>


                    <div className="summary-card">
                        <i className="fa-solid fa-clock"></i>

                        <div>
                            <h3>{underReviewCount}</h3>
                            <p>Under Review</p>
                        </div>
                    </div>


                    <div className="summary-card">
                        <i className="fa-solid fa-star"></i>

                        <div>
                            <h3>{shortlistedCount}</h3>
                            <p>Shortlisted</p>
                        </div>
                    </div>

                </div>


                {/* Application Title */}
                <div className="applications-title">

                    <h2>Application History</h2>

                    <span>
                        {applications.length}{" "}
                        {applications.length === 1
                            ? "Application"
                            : "Applications"}
                    </span>

                </div>


                {/* Applications List */}
                <div className="applications-list">

                    {applications.length > 0 ? (

                        applications.map((application) => (

                            <div
                                className="application-card"
                                key={application.jobId}
                            >

                                {/* Company Icon */}
                                <div className="application-company-icon">
                                    <i className="fa-solid fa-building"></i>
                                </div>


                                {/* Job Details */}
                                <div className="application-details">

                                    <h3>
                                        {application.job}
                                    </h3>

                                    <h4>
                                        {application.company}
                                    </h4>

                                    <div className="application-info">

                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                            {application.location}
                                        </span>

                                        <span>
                                            <i className="fa-regular fa-calendar"></i>
                                            Applied on {application.date}
                                        </span>

                                    </div>

                                </div>


                                {/* Status */}
                                <div className="application-status">

                                    <span
                                        className={`status ${
                                            application.status
                                                .toLowerCase()
                                                .replace(" ", "-")
                                        }`}
                                    >
                                        {application.status}
                                    </span>

                                </div>


                                {/* View Button */}
                                <button
                                    className="view-application"
                                    onClick={() =>
                                        alert(
                                            `Job: ${application.job}\nCompany: ${application.company}\nLocation: ${application.location}\nApplied on: ${application.date}\nStatus: ${application.status}`
                                        )
                                    }
                                >
                                    View
                                </button>

                            </div>

                        ))

                    ) : (

                        /* Empty State */
                        <div className="no-applications">

                            <i className="fa-solid fa-file-circle-xmark"></i>

                            <h3>No Applications Yet</h3>

                            <p>
                                You haven't applied for any jobs yet.
                                Start exploring jobs and apply for the
                                opportunities that match your skills.
                            </p>

                            <button
                                onClick={() =>
                                    navigate("/find-jobs")
                                }
                            >
                                <i className="fa-solid fa-magnifying-glass"></i>
                                Find Jobs
                            </button>

                        </div>

                    )}

                </div>


                {/* Find More Jobs */}
                {applications.length > 0 && (
                    <div className="find-more-jobs">

                        <h3>
                            Looking for more opportunities?
                        </h3>

                        <p>
                            Explore more jobs that match your skills
                            and career interests.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/find-jobs")
                            }
                        >
                            <i className="fa-solid fa-magnifying-glass"></i>
                            Find More Jobs
                        </button>

                    </div>
                )}

            </main>

        </div>
    );
}

export default Applications;