import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "./Applications.css";

function Applications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==================================================
    // FETCH APPLICATIONS FROM MONGODB
    // ==================================================

    useEffect(() => {

        const fetchApplications = async () => {

            try {

                const userData =
                    localStorage.getItem("currentUser");

                if (!userData) {
                    setLoading(false);
                    return;
                }

                const currentUser =
                    JSON.parse(userData);

                if (!currentUser.email) {
                    setLoading(false);
                    return;
                }

                const response =
                    await fetch(
                        `${API_URL}/api/applications/${encodeURIComponent(
                            currentUser.email
                        )}`
                    );

                const data =
                    await response.json();

                if (response.ok) {

                    setApplications(
                        data.applications || []
                    );

                } else {

                    console.error(
                        "Failed to fetch applications:",
                        data.message
                    );

                }

            } catch (error) {

                console.error(
                    "Error fetching applications:",
                    error
                );

            } finally {

                setLoading(false);

            }

        };

        fetchApplications();

    }, []);


    // ==================================================
    // APPLICATION COUNTS
    // ==================================================

    const underReviewCount =
        applications.filter(
            (application) =>
                application.status ===
                "Under Review"
        ).length;


    const shortlistedCount =
        applications.filter(
            (application) =>
                application.status ===
                "Shortlisted"
        ).length;


    // ==================================================
    // FORMAT DATE
    // ==================================================

    const formatDate = (date) => {

        if (!date) {
            return "Date not available";
        }

        try {

            return new Date(
                date
            ).toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

        } catch (error) {

            return date;

        }

    };


    // ==================================================
    // VIEW APPLICATION
    // ==================================================

    const handleViewApplication = (
        application
    ) => {

        alert(
            `Job: ${application.job}\n` +
            `Company: ${application.company}\n` +
            `Location: ${application.location}\n` +
            `Applied on: ${formatDate(application.date)}\n` +
            `Status: ${application.status}`
        );

    };


    return (

        <div className="applications-page">

            <header className="applications-header">

                <div className="applications-header-content">

                    <div>

                        <h1>
                            My Applications
                        </h1>

                        <p>
                            Track the jobs you have applied for.
                        </p>

                    </div>


                    <button
                        className="back-dashboard"
                        onClick={() =>
                            navigate(
                                "/student-dashboard"
                            )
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

                            <h3>
                                {applications.length}
                            </h3>

                            <p>
                                Total Applications
                            </p>

                        </div>

                    </div>


                    <div className="summary-card">

                        <i className="fa-solid fa-clock"></i>

                        <div>

                            <h3>
                                {underReviewCount}
                            </h3>

                            <p>
                                Under Review
                            </p>

                        </div>

                    </div>


                    <div className="summary-card">

                        <i className="fa-solid fa-star"></i>

                        <div>

                            <h3>
                                {shortlistedCount}
                            </h3>

                            <p>
                                Shortlisted
                            </p>

                        </div>

                    </div>

                </div>


                {/* Application Title */}

                <div className="applications-title">

                    <h2>
                        Application History
                    </h2>

                    <span>

                        {applications.length}{" "}

                        {applications.length === 1
                            ? "Application"
                            : "Applications"}

                    </span>

                </div>


                {/* Loading */}

                {loading ? (

                    <div className="no-applications">

                        <i className="fa-solid fa-spinner fa-spin"></i>

                        <h3>
                            Loading Applications...
                        </h3>

                        <p>
                            Please wait while we load your applications.
                        </p>

                    </div>

                ) : (


                    /* Applications List */

                    <div className="applications-list">

                        {applications.length > 0 ? (

                            applications.map(
                                (
                                    application,
                                    index
                                ) => (

                                    <div
                                        className="application-card"
                                        key={
                                            application._id ||
                                            `${application.jobId}-${index}`
                                        }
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

                                                    Applied on{" "}

                                                    {formatDate(
                                                        application.date
                                                    )}

                                                </span>

                                            </div>

                                        </div>


                                        {/* Status */}

                                        <div className="application-status">

                                            <span
                                                className={`status ${
                                                    application.status
                                                        .toLowerCase()
                                                        .replace(
                                                            /\s+/g,
                                                            "-"
                                                        )
                                                }`}
                                            >

                                                {application.status}

                                            </span>

                                        </div>


                                        {/* View Button */}

                                        <button
                                            className="view-application"
                                            onClick={() =>
                                                handleViewApplication(
                                                    application
                                                )
                                            }
                                        >

                                            View

                                        </button>

                                    </div>

                                )

                            )

                        ) : (


                            /* Empty State */

                            <div className="no-applications">

                                <i className="fa-solid fa-file-circle-xmark"></i>

                                <h3>
                                    No Applications Yet
                                </h3>

                                <p>

                                    You haven't applied for any jobs yet.
                                    Start exploring jobs and apply for the
                                    opportunities that match your skills.

                                </p>


                                <button
                                    onClick={() =>
                                        navigate(
                                            "/find-jobs"
                                        )
                                    }
                                >

                                    <i className="fa-solid fa-magnifying-glass"></i>

                                    Find Jobs

                                </button>

                            </div>

                        )}

                    </div>

                )}


                {/* Find More Jobs */}

                {!loading &&
                    applications.length > 0 && (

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
                                    navigate(
                                        "/find-jobs"
                                    )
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