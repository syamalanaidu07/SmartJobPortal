import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Shortlisted.css";

function Shortlisted() {
    const navigate = useNavigate();

    const [candidates, setCandidates] = useState([
        {
            id: 1,
            name: "Priya Sharma",
            email: "priya@gmail.com",
            job: "Frontend Developer",
            location: "Bangalore",
            skills: "HTML, CSS, React",
            appliedDate: "Sep 5, 2026",
            shortlistedDate: "Sep 6, 2026"
        },
        {
            id: 2,
            name: "Rahul Kumar",
            email: "rahul@gmail.com",
            job: "Software Developer",
            location: "Hyderabad",
            skills: "Java, React, JavaScript",
            appliedDate: "Sep 4, 2026",
            shortlistedDate: "Sep 5, 2026"
        },
        {
            id: 3,
            name: "Arjun Reddy",
            email: "arjun@gmail.com",
            job: "Data Analyst",
            location: "Hyderabad",
            skills: "Python, SQL, Tableau",
            appliedDate: "Sep 3, 2026",
            shortlistedDate: "Sep 4, 2026"
        }
    ]);

    const [search, setSearch] = useState("");
    const [jobFilter, setJobFilter] = useState("All");

    useEffect(() => {
        const savedCandidates = JSON.parse(
            localStorage.getItem("shortlistedCandidates") || "null"
        );

        if (savedCandidates) {
            setCandidates(savedCandidates);
        }
    }, []);

    const removeFromShortlist = (id) => {
        const confirmRemove = window.confirm(
            "Remove this candidate from shortlisted candidates?"
        );

        if (!confirmRemove) return;

        const updatedCandidates = candidates.filter(
            (candidate) => candidate.id !== id
        );

        setCandidates(updatedCandidates);

        localStorage.setItem(
            "shortlistedCandidates",
            JSON.stringify(updatedCandidates)
        );

        alert("Candidate removed from shortlist.");
    };

    const handleViewProfile = (candidate) => {
        alert(
            `Name: ${candidate.name}\n` +
            `Email: ${candidate.email}\n` +
            `Applied For: ${candidate.job}\n` +
            `Location: ${candidate.location}\n` +
            `Skills: ${candidate.skills}\n` +
            `Applied Date: ${candidate.appliedDate}\n` +
            `Shortlisted Date: ${candidate.shortlistedDate}`
        );
    };

    const filteredCandidates = candidates.filter((candidate) => {
        const matchesSearch =
            candidate.name
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            candidate.email
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            candidate.skills
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesJob =
            jobFilter === "All" ||
            candidate.job === jobFilter;

        return matchesSearch && matchesJob;
    });

    const jobs = [
        ...new Set(candidates.map((candidate) => candidate.job))
    ];

    return (
        <div className="shortlisted-page">

            {/* Header */}
            <div className="shortlisted-header">

                <div>
                    <h1>Shortlisted Candidates</h1>
                    <p>
                        Manage candidates selected for the next stage.
                    </p>
                </div>

                <button
                    className="back-dashboard-btn"
                    onClick={() =>
                        navigate("/recruiter-dashboard")
                    }
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Dashboard
                </button>

            </div>

            {/* Summary */}
            <div className="shortlisted-summary">

                <div className="shortlisted-summary-card">

                    <div className="shortlisted-summary-icon">
                        <i className="fa-solid fa-star"></i>
                    </div>

                    <div>
                        <span>Shortlisted Candidates</span>
                        <strong>{candidates.length}</strong>
                    </div>

                </div>

                <div className="shortlisted-summary-card">

                    <div className="shortlisted-summary-icon">
                        <i className="fa-solid fa-briefcase"></i>
                    </div>

                    <div>
                        <span>Jobs With Candidates</span>
                        <strong>{jobs.length}</strong>
                    </div>

                </div>

            </div>

            {/* Main Container */}
            <div className="shortlisted-container">

                <div className="shortlisted-container-header">

                    <div>
                        <h2>Selected Candidates</h2>

                        <p>
                            {filteredCandidates.length} candidates found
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
                                    setSearch(e.target.value)
                                }
                            />

                        </div>

                        {/* Job Filter */}
                        <select
                            value={jobFilter}
                            onChange={(e) =>
                                setJobFilter(e.target.value)
                            }
                        >
                            <option value="All">
                                All Jobs
                            </option>

                            {jobs.map((job) => (
                                <option
                                    key={job}
                                    value={job}
                                >
                                    {job}
                                </option>
                            ))}
                        </select>

                    </div>

                </div>

                {/* Candidates */}
                <div className="shortlisted-list">

                    {filteredCandidates.length === 0 ? (

                        <div className="no-shortlisted">

                            <i className="fa-solid fa-star"></i>

                            <h3>No Shortlisted Candidates</h3>

                            <p>
                                Candidates you shortlist will appear here.
                            </p>

                        </div>

                    ) : (

                        filteredCandidates.map((candidate) => (

                            <div
                                className="shortlisted-card"
                                key={candidate.id}
                            >

                                {/* Avatar */}
                                <div className="shortlisted-avatar">
                                    <i className="fa-solid fa-user"></i>
                                </div>

                                {/* Information */}
                                <div className="shortlisted-info">

                                    <h3>
                                        {candidate.name}
                                    </h3>

                                    <p className="candidate-email">
                                        <i className="fa-solid fa-envelope"></i>
                                        {candidate.email}
                                    </p>

                                    <p className="candidate-job">
                                        Applied for:
                                        <strong>
                                            {candidate.job}
                                        </strong>
                                    </p>

                                    <div className="candidate-details">

                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                            {candidate.location}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-code"></i>
                                            {candidate.skills}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-calendar-check"></i>
                                            Shortlisted {candidate.shortlistedDate}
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

                                    <button
                                        className="view-candidate-btn"
                                        onClick={() =>
                                            handleViewProfile(candidate)
                                        }
                                    >
                                        <i className="fa-solid fa-eye"></i>
                                        View
                                    </button>

                                    <button
                                        className="remove-shortlist-btn"
                                        onClick={() =>
                                            removeFromShortlist(
                                                candidate.id
                                            )
                                        }
                                    >
                                        <i className="fa-solid fa-star"></i>
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default Shortlisted;