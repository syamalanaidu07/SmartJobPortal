import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Applicants.css";

function Applicants() {
    const navigate = useNavigate();

    const [applicants, setApplicants] = useState([
        {
            id: 1,
            name: "Rahul Kumar",
            email: "rahul@gmail.com",
            job: "Software Developer",
            location: "Hyderabad",
            skills: "Java, React, JavaScript",
            appliedDate: "Sep 6, 2026",
            status: "Under Review"
        },
        {
            id: 2,
            name: "Priya Sharma",
            email: "priya@gmail.com",
            job: "Frontend Developer",
            location: "Bangalore",
            skills: "HTML, CSS, React",
            appliedDate: "Sep 5, 2026",
            status: "Shortlisted"
        },
        {
            id: 3,
            name: "Arjun Reddy",
            email: "arjun@gmail.com",
            job: "Data Analyst",
            location: "Hyderabad",
            skills: "Python, SQL, Tableau",
            appliedDate: "Sep 4, 2026",
            status: "Under Review"
        },
        {
            id: 4,
            name: "Sneha Rao",
            email: "sneha@gmail.com",
            job: "Software Developer",
            location: "Hyderabad",
            skills: "Java, Spring Boot, SQL",
            appliedDate: "Sep 3, 2026",
            status: "Rejected"
        }
    ]);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        const savedApplicants = JSON.parse(
            localStorage.getItem("recruiterApplicants") || "null"
        );

        if (savedApplicants) {
            setApplicants(savedApplicants);
        }
    }, []);

    const updateApplicantStatus = (id, status) => {
        const updatedApplicants = applicants.map((applicant) =>
            applicant.id === id
                ? { ...applicant, status }
                : applicant
        );

        setApplicants(updatedApplicants);

        localStorage.setItem(
            "recruiterApplicants",
            JSON.stringify(updatedApplicants)
        );
    };

    const handleViewProfile = (applicant) => {
        alert(
            `Name: ${applicant.name}\n` +
            `Email: ${applicant.email}\n` +
            `Applied For: ${applicant.job}\n` +
            `Location: ${applicant.location}\n` +
            `Skills: ${applicant.skills}\n` +
            `Applied Date: ${applicant.appliedDate}\n` +
            `Status: ${applicant.status}`
        );
    };

    const filteredApplicants = applicants.filter((applicant) => {
        const matchesSearch =
            applicant.name
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            applicant.job
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            applicant.skills
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || applicant.status === filter;

        return matchesSearch && matchesFilter;
    });

    const totalApplicants = applicants.length;

    const underReview = applicants.filter(
        (applicant) => applicant.status === "Under Review"
    ).length;

    const shortlisted = applicants.filter(
        (applicant) => applicant.status === "Shortlisted"
    ).length;

    const rejected = applicants.filter(
        (applicant) => applicant.status === "Rejected"
    ).length;

    return (
        <div className="applicants-page">

            {/* Header */}
            <div className="applicants-header">

                <div>
                    <h1>Applicants</h1>
                    <p>
                        Review and manage candidates who applied for your jobs.
                    </p>
                </div>

                <button
                    className="back-dashboard-btn"
                    onClick={() => navigate("/recruiter-dashboard")}
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Dashboard
                </button>

            </div>

            {/* Statistics */}
            <div className="applicant-summary">

                <div className="applicant-summary-card">
                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-users"></i>
                    </div>

                    <div>
                        <span>Total Applicants</span>
                        <strong>{totalApplicants}</strong>
                    </div>
                </div>

                <div className="applicant-summary-card">
                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-clock"></i>
                    </div>

                    <div>
                        <span>Under Review</span>
                        <strong>{underReview}</strong>
                    </div>
                </div>

                <div className="applicant-summary-card">
                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-star"></i>
                    </div>

                    <div>
                        <span>Shortlisted</span>
                        <strong>{shortlisted}</strong>
                    </div>
                </div>

                <div className="applicant-summary-card">
                    <div className="applicant-summary-icon">
                        <i className="fa-solid fa-circle-xmark"></i>
                    </div>

                    <div>
                        <span>Rejected</span>
                        <strong>{rejected}</strong>
                    </div>
                </div>

            </div>

            {/* Applicants Container */}
            <div className="applicants-container">

                <div className="applicants-container-header">

                    <div>
                        <h2>Candidate Applications</h2>
                        <p>
                            {filteredApplicants.length} applicants found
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
                                    setSearch(e.target.value)
                                }
                            />
                        </div>

                        {/* Filter */}
                        <select
                            value={filter}
                            onChange={(e) =>
                                setFilter(e.target.value)
                            }
                        >
                            <option value="All">All Status</option>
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

                {/* Applicant List */}
                <div className="applicants-list">

                    {filteredApplicants.length === 0 ? (

                        <div className="no-applicants">
                            <i className="fa-solid fa-users"></i>
                            <h3>No Applicants Found</h3>
                            <p>
                                Try changing your search or filter.
                            </p>
                        </div>

                    ) : (

                        filteredApplicants.map((applicant) => (

                            <div
                                className="applicant-card"
                                key={applicant.id}
                            >

                                {/* Avatar */}
                                <div className="applicant-avatar">
                                    <i className="fa-solid fa-user"></i>
                                </div>

                                {/* Information */}
                                <div className="applicant-info">

                                    <h3>{applicant.name}</h3>

                                    <p className="applicant-email">
                                        <i className="fa-solid fa-envelope"></i>
                                        {applicant.email}
                                    </p>

                                    <p className="applicant-job">
                                        Applied for:
                                        <strong>
                                            {applicant.job}
                                        </strong>
                                    </p>

                                    <div className="applicant-details">

                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                            {applicant.location}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-code"></i>
                                            {applicant.skills}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-calendar"></i>
                                            {applicant.appliedDate}
                                        </span>

                                    </div>

                                </div>

                                {/* Status */}
                                <div
                                    className={`applicant-status ${applicant.status
                                        .toLowerCase()
                                        .replace(" ", "-")}`}
                                >
                                    {applicant.status}
                                </div>

                                {/* Actions */}
                                <div className="applicant-actions">

                                    <button
                                        className="view-profile-btn"
                                        onClick={() =>
                                            handleViewProfile(applicant)
                                        }
                                    >
                                        <i className="fa-solid fa-eye"></i>
                                        View
                                    </button>

                                    {applicant.status !== "Shortlisted" && (
                                        <button
                                            className="shortlist-btn"
                                            onClick={() =>
                                                updateApplicantStatus(
                                                    applicant.id,
                                                    "Shortlisted"
                                                )
                                            }
                                        >
                                            <i className="fa-solid fa-star"></i>
                                            Shortlist
                                        </button>
                                    )}

                                    {applicant.status !== "Rejected" && (
                                        <button
                                            className="reject-btn"
                                            onClick={() =>
                                                updateApplicantStatus(
                                                    applicant.id,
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

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default Applicants;