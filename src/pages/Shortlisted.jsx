import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "../Shortlisted.css";

function Shortlisted() {
    const navigate = useNavigate();

    const [candidates, setCandidates] = useState([]);
    const [search, setSearch] = useState("");
    const [jobFilter, setJobFilter] = useState("All");
    const [loading, setLoading] = useState(true);

    // ==================================================
    // GET LOGGED-IN RECRUITER
    // ==================================================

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

        const fetchShortlistedCandidates = async () => {

            if (!recruiterEmail) {

                setCandidates([]);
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

                    // Show only shortlisted applications

                    const shortlisted =
                        (data.applications || []).filter(
                            (application) =>
                                application.status ===
                                "Shortlisted"
                        );


                    setCandidates(
                        shortlisted
                    );

                } else {

                    console.error(
                        "Failed to fetch shortlisted candidates:",
                        data.message
                    );

                    setCandidates([]);
                }

            } catch (error) {

                console.error(
                    "Error fetching shortlisted candidates:",
                    error
                );

                setCandidates([]);

            } finally {

                setLoading(false);
            }
        };


        fetchShortlistedCandidates();

    }, [recruiterEmail]);


    // ==================================================
    // REMOVE FROM SHORTLIST
    // ==================================================

    const removeFromShortlist = async (
        id
    ) => {

        const confirmRemove =
            window.confirm(
                "Remove this candidate from shortlisted candidates?"
            );

        if (!confirmRemove) {
            return;
        }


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
                        status: "Applied"
                    })
                }
            );


            const data =
                await response.json();


            if (
                response.ok &&
                data.success
            ) {

                // Remove candidate from current list

                setCandidates(
                    (currentCandidates) =>
                        currentCandidates.filter(
                            (candidate) =>
                                candidate._id !== id
                        )
                );


                alert(
                    "Candidate removed from shortlist."
                );

            } else {

                alert(
                    data.message ||
                    "Failed to remove candidate from shortlist."
                );
            }

        } catch (error) {

            console.error(
                "Remove shortlist error:",
                error
            );

            alert(
                "Unable to remove candidate from shortlist."
            );
        }
    };


    // ==================================================
    // VIEW CANDIDATE
    // ==================================================

    const handleViewProfile = (
        candidate
    ) => {

        alert(
            `Name: ${
                candidate.studentName ||
                "N/A"
            }\n` +

            `Email: ${
                candidate.studentEmail ||
                "N/A"
            }\n` +

            `Applied For: ${
                candidate.job ||
                "N/A"
            }\n` +

            `Company: ${
                candidate.company ||
                "N/A"
            }\n` +

            `Location: ${
                candidate.location ||
                "N/A"
            }\n` +

            `Applied Date: ${
                candidate.date
                    ? new Date(
                        candidate.date
                    ).toLocaleDateString(
                        "en-IN"
                    )
                    : "N/A"
            }\n` +

            `Status: Shortlisted`
        );
    };


    // ==================================================
    // SEARCH + JOB FILTER
    // ==================================================

    const filteredCandidates =
        candidates.filter(
            (candidate) => {

                const name =
                    candidate.studentName ||
                    "";

                const email =
                    candidate.studentEmail ||
                    "";

                const job =
                    candidate.job ||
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


                const matchesJob =
                    jobFilter === "All" ||
                    job === jobFilter;


                return (
                    matchesSearch &&
                    matchesJob
                );
            }
        );


    // ==================================================
    // GET UNIQUE JOBS
    // ==================================================

    const jobs = [
        ...new Set(
            candidates.map(
                (candidate) =>
                    candidate.job
            )
        )
    ];


    // ==================================================
    // FORMAT DATE
    // ==================================================

    const formatDate = (
        date
    ) => {

        if (!date) {
            return "Date not available";
        }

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
    };


    return (

        <div className="shortlisted-page">


            {/* ================= HEADER ================= */}

            <div className="shortlisted-header">

                <div>

                    <h1>
                        Shortlisted Candidates
                    </h1>

                    <p>
                        Manage candidates selected
                        for the next stage.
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


            {/* ================= SUMMARY ================= */}

            <div className="shortlisted-summary">


                {/* Shortlisted Candidates */}

                <div className="shortlisted-summary-card">

                    <div className="shortlisted-summary-icon">

                        <i className="fa-solid fa-star"></i>

                    </div>


                    <div>

                        <span>
                            Shortlisted Candidates
                        </span>

                        <strong>
                            {candidates.length}
                        </strong>

                    </div>

                </div>


                {/* Jobs With Candidates */}

                <div className="shortlisted-summary-card">

                    <div className="shortlisted-summary-icon">

                        <i className="fa-solid fa-briefcase"></i>

                    </div>


                    <div>

                        <span>
                            Jobs With Candidates
                        </span>

                        <strong>
                            {jobs.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* ================= MAIN CONTAINER ================= */}

            <div className="shortlisted-container">


                {/* Container Header */}

                <div className="shortlisted-container-header">

                    <div>

                        <h2>
                            Selected Candidates
                        </h2>

                        <p>
                            {filteredCandidates.length}{" "}
                            candidates found
                        </p>

                    </div>


                    <div className="shortlisted-controls">


                        {/* Search */}

                        <div className="shortlisted-search">

                            <i className="fa-solid fa-magnifying-glass"></i>

                            <input
                                type="text"
                                placeholder="Search candidates..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        {/* Job Filter */}

                        <select
                            value={jobFilter}
                            onChange={(e) =>
                                setJobFilter(
                                    e.target.value
                                )
                            }
                        >

                            <option value="All">
                                All Jobs
                            </option>


                            {jobs.map(
                                (job) => (

                                    <option
                                        key={job}
                                        value={job}
                                    >
                                        {job}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                </div>


                {/* ================= CANDIDATES ================= */}

                <div className="shortlisted-list">


                    {loading ? (

                        <div className="no-shortlisted">

                            <i className="fa-solid fa-spinner"></i>

                            <h3>
                                Loading Shortlisted Candidates...
                            </h3>

                        </div>


                    ) : filteredCandidates.length === 0 ? (

                        <div className="no-shortlisted">

                            <i className="fa-solid fa-star"></i>

                            <h3>
                                No Shortlisted Candidates
                            </h3>

                            <p>
                                Candidates you shortlist
                                will appear here.
                            </p>

                        </div>


                    ) : (

                        filteredCandidates.map(
                            (candidate) => (

                                <div
                                    className="shortlisted-card"
                                    key={
                                        candidate._id
                                    }
                                >


                                    {/* Avatar */}

                                    <div className="shortlisted-avatar">

                                        <i className="fa-solid fa-user"></i>

                                    </div>


                                    {/* Information */}

                                    <div className="shortlisted-info">

                                        <h3>
                                            {
                                                candidate.studentName ||
                                                "Student"
                                            }
                                        </h3>


                                        <p className="candidate-email">

                                            <i className="fa-solid fa-envelope"></i>

                                            {
                                                candidate.studentEmail ||
                                                "Email not available"
                                            }

                                        </p>


                                        <p className="candidate-job">

                                            Applied for:

                                            <strong>
                                                {
                                                    candidate.job ||
                                                    "Job"
                                                }
                                            </strong>

                                        </p>


                                        <div className="candidate-details">


                                            <span>

                                                <i className="fa-solid fa-location-dot"></i>

                                                {
                                                    candidate.location ||
                                                    "Location not available"
                                                }

                                            </span>


                                            <span>

                                                <i className="fa-solid fa-calendar-check"></i>

                                                Shortlisted

                                                {" "}

                                                {
                                                    formatDate(
                                                        candidate.date
                                                    )
                                                }

                                            </span>

                                        </div>

                                    </div>


                                    {/* Status */}

                                    <div className="shortlisted-status">

                                        <i className="fa-solid fa-star"></i>

                                        Shortlisted

                                    </div>


                                    {/* Actions */}

                                    <div className="shortlisted-actions">


                                        {/* View */}

                                        <button
                                            className="view-candidate-btn"
                                            onClick={() =>
                                                handleViewProfile(
                                                    candidate
                                                )
                                            }
                                        >

                                            <i className="fa-solid fa-eye"></i>

                                            View

                                        </button>


                                        {/* Remove */}

                                        <button
                                            className="remove-shortlist-btn"
                                            onClick={() =>
                                                removeFromShortlist(
                                                    candidate._id
                                                )
                                            }
                                        >

                                            <i className="fa-solid fa-star"></i>

                                            Remove

                                        </button>

                                    </div>

                                </div>

                            )
                        )

                    )}

                </div>

            </div>

        </div>
    );
}

export default Shortlisted;