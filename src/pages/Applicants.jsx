import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "./Applicants.css";

function Applicants() {
    const navigate = useNavigate();

    const [applicants, setApplicants] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(true);

    // Get logged-in recruiter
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

    // ==================================================
    // FETCH RECRUITER APPLICATIONS
    // ==================================================

    useEffect(() => {

        const fetchApplications = async () => {

            if (!recruiterEmail) {
                setApplicants([]);
                setLoading(false);
                return;
            }

            try {

                const response = await fetch(
                    `${API_URL}/api/recruiter-applications/${encodeURIComponent(
                        recruiterEmail
                    )}`
                );

                const data =
                    await response.json();

                if (
                    response.ok &&
                    data.success
                ) {

                    setApplicants(
                        data.applications || []
                    );

                } else {

                    console.error(
                        "Failed to fetch applications:",
                        data.message
                    );

                    setApplicants([]);
                }

            } catch (error) {

                console.error(
                    "Error fetching applications:",
                    error
                );

                setApplicants([]);

            } finally {

                setLoading(false);

            }

        };

        fetchApplications();

    }, [recruiterEmail]);


    // ==================================================
    // UPDATE APPLICATION STATUS
    // ==================================================

    const updateApplicantStatus = async (
        id,
        status
    ) => {

        try {

            const response = await fetch(
                `${API_URL}/api/applications/${id}/status`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        status: status
                    })
                }
            );

            const data =
                await response.json();

            if (
                response.ok &&
                data.success
            ) {

                setApplicants(
                    (currentApplicants) =>
                        currentApplicants.map(
                            (applicant) =>
                                applicant._id === id
                                    ? {
                                        ...applicant,
                                        status: status
                                    }
                                    : applicant
                        )
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update applicant status."
                );

            }

        } catch (error) {

            console.error(
                "Update status error:",
                error
            );

            alert(
                "Unable to update applicant status."
            );

        }

    };


    // ==================================================
    // VIEW APPLICANT
    // ==================================================

    const handleViewProfile = (
        applicant
    ) => {

        alert(
            `Name: ${applicant.studentName || "N/A"}\n` +
            `Email: ${applicant.studentEmail || "N/A"}\n` +
            `Applied For: ${applicant.job || "N/A"}\n` +
            `Company: ${applicant.company || "N/A"}\n` +
            `Location: ${applicant.location || "N/A"}\n` +
            `Applied Date: ${
                applicant.date
                    ? new Date(
                        applicant.date
                    ).toLocaleDateString(
                        "en-IN"
                    )
                    : "N/A"
            }\n` +
            `Status: ${
                applicant.status || "Applied"
            }`
        );

    };


    // ==================================================
    // SEARCH + FILTER
    // ==================================================

    const filteredApplicants =
        applicants.filter(
            (applicant) => {

                const name =
                    applicant.studentName ||
                    "";

                const email =
                    applicant.studentEmail ||
                    "";

                const job =
                    applicant.job ||
                    "";

                const matchesSearch =
                    name
                        .toLowerCase()
                        .includes(
                            search.toLowerCase()
                        ) ||
                    email
                        .toLowerCase()
                        .includes(
                            search.toLowerCase()
                        ) ||
                    job
                        .toLowerCase()
                        .includes(
                            search.toLowerCase()
                        );

                const applicantStatus =
                    applicant.status ||
                    "Applied";

                const matchesFilter =
                    filter === "All" ||
                    applicantStatus ===
                    filter;

                return (
                    matchesSearch &&
                    matchesFilter
                );

            }
        );


    // ==================================================
    // STATISTICS
    // ==================================================

    const totalApplicants =
        applicants.length;

    const underReview =
        applicants.filter(
            (applicant) =>
                applicant.status ===
                "Under Review" ||
                applicant.status ===
                "Applied"
        ).length;

    const shortlisted =
        applicants.filter(
            (applicant) =>
                applicant.status ===
                "Shortlisted"
        ).length;

    const rejected =
        applicants.filter(
            (applicant) =>
                applicant.status ===
                "Rejected"
        ).length;


    return (
        <div className="applicants-page">

            {/* ================= HEADER ================= */}

            <div className="applicants-header">

                <div>

                    <h1>Applicants</h1>

                    <p>
                        Review and manage candidates
                        who applied for your jobs.
                    </p>

                </div>

                <button
                    className="back-dashboard-btn"
                    onClick={() =>
                        navigate(
                            "/recruiter-dashboard"
                        )
                    }
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Dashboard
                </button>

            </div>


            {/* ================= STATISTICS ================= */}

            <div className="applicant-summary">

                <div className="applicant-summary-card">

                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-users"></i>
                    </div>

                    <div>

                        <span>
                            Total Applicants
                        </span>

                        <strong>
                            {totalApplicants}
                        </strong>

                    </div>

                </div>


                <div className="applicant-summary-card">

                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-clock"></i>
                    </div>

                    <div>

                        <span>
                            Under Review
                        </span>

                        <strong>
                            {underReview}
                        </strong>

                    </div>

                </div>


                <div className="applicant-summary-card">

                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-star"></i>
                    </div>

                    <div>

                        <span>
                            Shortlisted
                        </span>

                        <strong>
                            {shortlisted}
                        </strong>

                    </div>

                </div>


                <div className="applicant-summary-card">

                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-circle-xmark"></i>
                    </div>

                    <div>

                        <span>
                            Rejected
                        </span>

                        <strong>
                            {rejected}
                        </strong>

                    </div>

                </div>

            </div>


            {/* ================= APPLICANTS CONTAINER ================= */}

            <div className="applicants-container">

                <div className="applicants-container-header">

                    <div>

                        <h2>
                            Candidate Applications
                        </h2>

                        <p>
                            {filteredApplicants.length}{" "}
                            applicants found
                        </p>

                    </div>


                    <div className="applicant-controls">

                        {/* Search */}

                        <div className="applicant-search">

                            <i className="fa-solid fa-magnifying-glass"></i>

                            <input
                                type="text"
                                placeholder="Search applicants..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        {/* Filter */}

                        <select
                            value={filter}
                            onChange={(e) =>
                                setFilter(
                                    e.target.value
                                )
                            }
                        >

                            <option value="All">
                                All Status
                            </option>

                            <option value="Applied">
                                Applied
                            </option>

                            <option value="Under Review">
                                Under Review
                            </option>

                            <option value="Shortlisted">
                                Shortlisted
                            </option>

                            <option value="Rejected">
                                Rejected
                            </option>

                        </select>

                    </div>

                </div>


                {/* ================= APPLICANT LIST ================= */}

                <div className="applicants-list">

                    {loading ? (

                        <div className="no-applicants">

                            <i className="fa-solid fa-spinner"></i>

                            <h3>
                                Loading Applicants...
                            </h3>

                        </div>

                    ) : filteredApplicants.length === 0 ? (

                        <div className="no-applicants">

                            <i className="fa-solid fa-users"></i>

                            <h3>
                                No Applicants Found
                            </h3>

                            <p>
                                No candidates have applied
                                for your jobs yet.
                            </p>

                        </div>

                    ) : (

                        filteredApplicants.map(
                            (applicant) => {

                                const applicantStatus =
                                    applicant.status ||
                                    "Applied";

                                return (

                                    <div
                                        className="applicant-card"
                                        key={
                                            applicant._id
                                        }
                                    >

                                        {/* Avatar */}

                                        <div className="applicant-avatar">

                                            <i className="fa-solid fa-user"></i>

                                        </div>


                                        {/* Information */}

                                        <div className="applicant-info">

                                            <h3>
                                                {
                                                    applicant.studentName ||
                                                    "Student"
                                                }
                                            </h3>


                                            <p className="applicant-email">

                                                <i className="fa-solid fa-envelope"></i>

                                                {
                                                    applicant.studentEmail ||
                                                    "Email not available"
                                                }

                                            </p>


                                            <p className="applicant-job">

                                                Applied for:

                                                <strong>
                                                    {
                                                        applicant.job ||
                                                        "Job"
                                                    }
                                                </strong>

                                            </p>


                                            <div className="applicant-details">

                                                <span>

                                                    <i className="fa-solid fa-location-dot"></i>

                                                    {
                                                        applicant.location ||
                                                        "Location not available"
                                                    }

                                                </span>


                                                <span>

                                                    <i className="fa-solid fa-calendar"></i>

                                                    {
                                                        applicant.date
                                                            ? new Date(
                                                                applicant.date
                                                            ).toLocaleDateString(
                                                                "en-IN",
                                                                {
                                                                    day: "2-digit",
                                                                    month: "short",
                                                                    year: "numeric"
                                                                }
                                                            )
                                                            : "Date not available"
                                                    }

                                                </span>

                                            </div>

                                        </div>


                                        {/* Status */}

                                        <div
                                            className={`applicant-status ${applicantStatus
                                                .toLowerCase()
                                                .replace(
                                                    " ",
                                                    "-"
                                                )}`}
                                        >

                                            {applicantStatus}

                                        </div>


                                        {/* Actions */}

                                        <div className="applicant-actions">

                                            <button
                                                className="view-profile-btn"
                                                onClick={() =>
                                                    handleViewProfile(
                                                        applicant
                                                    )
                                                }
                                            >

                                                <i className="fa-solid fa-eye"></i>

                                                View

                                            </button>


                                            {applicantStatus !==
                                                "Shortlisted" && (

                                                <button
                                                    className="shortlist-btn"
                                                    onClick={() =>
                                                        updateApplicantStatus(
                                                            applicant._id,
                                                            "Shortlisted"
                                                        )
                                                    }
                                                >

                                                    <i className="fa-solid fa-star"></i>

                                                    Shortlist

                                                </button>

                                            )}


                                            {applicantStatus !==
                                                "Rejected" && (

                                                <button
                                                    className="reject-btn"
                                                    onClick={() =>
                                                        updateApplicantStatus(
                                                            applicant._id,
                                                            "Rejected"
                                                        )
                                                    }
                                                >

                                                    <i className="fa-solid fa-xmark"></i>

                                                    Reject

                                                </button>

                                            )}

                                        </div>

                                    </div>

                                );

                            }
                        )

                    )}

                </div>

            </div>

        </div>
    );
}

export default Applicants;