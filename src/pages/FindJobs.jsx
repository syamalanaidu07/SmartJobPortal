import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./FindJobs.css";

function FindJobs() {
    const navigate = useNavigate();

    const jobs = [
        {
            id: 1,
            title: "Software Developer",
            company: "Infosys",
            location: "Hyderabad",
            type: "Full Time",
            salary: "₹4 - ₹7 LPA",
            skills: ["Java", "React", "JavaScript"],
            posted: "2 days ago"
        },
        {
            id: 2,
            title: "Data Analyst",
            company: "TCS",
            location: "Hyderabad",
            type: "Full Time",
            salary: "₹4 - ₹8 LPA",
            skills: ["Python", "SQL", "Tableau"],
            posted: "3 days ago"
        },
        {
            id: 3,
            title: "Python Developer",
            company: "Wipro",
            location: "Bangalore",
            type: "Full Time",
            salary: "₹5 - ₹9 LPA",
            skills: ["Python", "Flask", "SQL"],
            posted: "1 day ago"
        },
        {
            id: 4,
            title: "Frontend Developer",
            company: "Accenture",
            location: "Hyderabad",
            type: "Full Time",
            salary: "₹5 - ₹10 LPA",
            skills: ["HTML", "CSS", "React"],
            posted: "4 days ago"
        },
        {
            id: 5,
            title: "Data Scientist",
            company: "Deloitte",
            location: "Bangalore",
            type: "Full Time",
            salary: "₹7 - ₹12 LPA",
            skills: ["Python", "Machine Learning", "SQL"],
            posted: "2 days ago"
        },
        {
            id: 6,
            title: "Java Developer",
            company: "Tech Mahindra",
            location: "Chennai",
            type: "Full Time",
            salary: "₹4 - ₹8 LPA",
            skills: ["Java", "Spring Boot", "SQL"],
            posted: "5 days ago"
        },
        {
            id: 7,
            title: "Web Developer",
            company: "Cognizant",
            location: "Pune",
            type: "Full Time",
            salary: "₹4 - ₹7 LPA",
            skills: ["HTML", "CSS", "JavaScript"],
            posted: "3 days ago"
        },
        {
            id: 8,
            title: "React Developer",
            company: "Capgemini",
            location: "Bangalore",
            type: "Internship",
            salary: "₹20,000 - ₹35,000 / month",
            skills: ["React", "JavaScript", "CSS"],
            posted: "1 day ago"
        }
    ];

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("All Locations");
    const [jobType, setJobType] = useState("All Types");

    const [savedJobs, setSavedJobs] = useState(() => {
        const saved = localStorage.getItem("savedJobs");
        return saved ? JSON.parse(saved) : [];
    });

    // Save / Remove Job
    const handleSaveJob = (jobId) => {
        let updatedJobs;

        if (savedJobs.includes(jobId)) {
            updatedJobs = savedJobs.filter(
                (id) => id !== jobId
            );
        } else {
            updatedJobs = [...savedJobs, jobId];
        }

        setSavedJobs(updatedJobs);

        localStorage.setItem(
            "savedJobs",
            JSON.stringify(updatedJobs)
        );
    };

    // Apply for Job
    const handleApplyJob = (job) => {
        const existingApplications = JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

        // Check if already applied
        const alreadyApplied = existingApplications.some(
            (application) => application.jobId === job.id
        );

        if (alreadyApplied) {
            alert("You have already applied for this job.");
            return;
        }

        const newApplication = {
            jobId: job.id,
            job: job.title,
            company: job.company,
            location: job.location,
            date: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
            }),
            status: "Applied"
        };

        const updatedApplications = [
            ...existingApplications,
            newApplication
        ];

        localStorage.setItem(
            "applications",
            JSON.stringify(updatedApplications)
        );

        alert("Application submitted successfully!");

        // Go to My Applications
        navigate("/applications");
    };

    // Filter Jobs
    const filteredJobs = jobs.filter((job) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText) ||
            job.skills.some((skill) =>
                skill.toLowerCase().includes(searchText)
            );

        const matchesLocation =
            location === "All Locations" ||
            job.location === location;

        const matchesType =
            jobType === "All Types" ||
            job.type === jobType;

        return (
            matchesSearch &&
            matchesLocation &&
            matchesType
        );
    });

    return (
        <div className="find-jobs-page">

            {/* Header */}
            <header className="find-jobs-header">

                <div className="find-jobs-logo">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>Smart Job Portal</span>
                </div>

                <Link
                    to="/student-dashboard"
                    className="back-dashboard"
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Dashboard
                </Link>

            </header>


            {/* Main Content */}
            <main className="find-jobs-content">

                {/* Title */}
                <div className="find-jobs-title">

                    <p>JOB SEARCH</p>

                    <h1>Find Your Next Opportunity</h1>

                    <span>
                        Search and discover jobs that match your
                        skills and career goals.
                    </span>

                </div>


                {/* Search & Filters */}
                <section className="job-search-box">

                    <div className="search-input">

                        <i className="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="text"
                            placeholder="Search job title, company or skills..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    <div className="filter-input">

                        <i className="fa-solid fa-location-dot"></i>

                        <select
                            value={location}
                            onChange={(e) =>
                                setLocation(e.target.value)
                            }
                        >
                            <option>All Locations</option>
                            <option>Hyderabad</option>
                            <option>Bangalore</option>
                            <option>Chennai</option>
                            <option>Pune</option>
                        </select>

                    </div>


                    <div className="filter-input">

                        <i className="fa-solid fa-briefcase"></i>

                        <select
                            value={jobType}
                            onChange={(e) =>
                                setJobType(e.target.value)
                            }
                        >
                            <option>All Types</option>
                            <option>Full Time</option>
                            <option>Internship</option>
                        </select>

                    </div>

                </section>


                {/* Result Header */}
                <div className="results-header">

                    <div>
                        <h2>Available Jobs</h2>

                        <p>
                            {filteredJobs.length} jobs found
                        </p>
                    </div>

                </div>


                {/* Job Cards */}
                <section className="find-jobs-list">

                    {filteredJobs.length > 0 ? (

                        filteredJobs.map((job) => (

                            <article
                                className="find-job-card"
                                key={job.id}
                            >

                                {/* Company Icon */}
                                <div className="find-job-icon">
                                    <i className="fa-solid fa-building"></i>
                                </div>


                                {/* Job Details */}
                                <div className="find-job-details">

                                    <div className="job-title-row">

                                        <div>
                                            <h3>{job.title}</h3>

                                            <p className="company-name">
                                                {job.company}
                                            </p>
                                        </div>

                                    </div>


                                    <div className="find-job-meta">

                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                            {job.location}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-clock"></i>
                                            {job.type}
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-indian-rupee-sign"></i>
                                            {job.salary}
                                        </span>

                                    </div>


                                    <div className="find-job-skills">

                                        {job.skills.map(
                                            (skill, index) => (
                                                <span key={index}>
                                                    {skill}
                                                </span>
                                            )
                                        )}

                                    </div>

                                </div>


                                {/* Actions */}
                                <div className="find-job-actions">

                                    <span className="posted-date">
                                        {job.posted}
                                    </span>

                                    <button
                                        className={`save-job-btn ${
                                            savedJobs.includes(job.id)
                                                ? "saved"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleSaveJob(job.id)
                                        }
                                    >
                                        <i
                                            className={
                                                savedJobs.includes(
                                                    job.id
                                                )
                                                    ? "fa-solid fa-bookmark"
                                                    : "fa-regular fa-bookmark"
                                            }
                                        ></i>
                                    </button>

                                    <button
                                        className="apply-btn"
                                        onClick={() =>
                                            handleApplyJob(job)
                                        }
                                    >
                                        Apply Now
                                    </button>

                                </div>

                            </article>

                        ))

                    ) : (

                        <div className="no-jobs">

                            <i className="fa-solid fa-magnifying-glass"></i>

                            <h3>No jobs found</h3>

                            <p>
                                Try changing your search or filters.
                            </p>

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default FindJobs;