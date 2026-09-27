import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "./FindJobs.css";

function FindJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("All Locations");
    const [jobType, setJobType] = useState("All Types");
    const [savedJobs, setSavedJobs] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    // ==================================================
    // FORMAT JOB DATE
    // ==================================================

    const formatJobDate = (createdAt) => {
        if (!createdAt) {
            return "Recently posted";
        }

        try {
            return new Date(createdAt).toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            });
        } catch (error) {
            console.error("Date formatting error:", error);
            return "Recently posted";
        }
    };

    // ==================================================
    // GET CURRENT USER
    // ==================================================

    useEffect(() => {
        const userData = localStorage.getItem("currentUser");

        if (userData) {
            try {
                const user = JSON.parse(userData);
                setCurrentUser(user);
            } catch (error) {
                console.error("Invalid current user data:", error);
            }
        }
    }, []);

    // ==================================================
    // FETCH JOBS FROM MONGODB
    // ==================================================

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/api/jobs`
                );

                const data = await response.json();

                if (response.ok) {
                    const formattedJobs = (data.jobs || []).map((job) => ({
                        ...job,

                        id:
                            job._id?.toString() ||
                            job.id?.toString()
                    }));

                    setJobs(formattedJobs);
                } else {
                    console.error(
                        "Failed to fetch jobs:",
                        data.message
                    );
                }
            } catch (error) {
                console.error(
                    "Error fetching jobs:",
                    error
                );
            }
        };

        fetchJobs();
    }, []);

    // ==================================================
    // FETCH SAVED JOBS
    // ==================================================

    useEffect(() => {
        const fetchSavedJobs = async () => {
            if (!currentUser?.email) {
                return;
            }

            try {
                const response = await fetch(
                    `${API_URL}/api/saved-jobs/${encodeURIComponent(
                        currentUser.email
                    )}`
                );

                const data = await response.json();

                if (response.ok) {
                    const savedJobIds =
                        (data.savedJobs || []).map(
                            (savedJob) =>
                                savedJob.jobId?.toString()
                        );

                    setSavedJobs(savedJobIds);
                } else {
                    console.error(
                        "Failed to fetch saved jobs:",
                        data.message
                    );
                }
            } catch (error) {
                console.error(
                    "Error fetching saved jobs:",
                    error
                );
            }
        };

        fetchSavedJobs();
    }, [currentUser]);

    // ==================================================
    // SAVE / REMOVE JOB
    // ==================================================

    const handleSaveJob = async (job) => {
        if (!currentUser) {
            alert(
                "Please login as a student to save jobs."
            );

            navigate("/login");
            return;
        }

        if (currentUser.role !== "student") {
            alert(
                "Please login as a student to save jobs."
            );

            return;
        }

        const jobId =
            job._id?.toString() ||
            job.id?.toString();

        const isAlreadySaved =
            savedJobs.includes(jobId);

        try {
            // REMOVE SAVED JOB
            if (isAlreadySaved) {
                const response = await fetch(
                    `${API_URL}/api/saved-jobs`,
                    {
                        method: "DELETE",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            jobId: jobId,
                            studentEmail:
                                currentUser.email
                        })
                    }
                );

                const data =
                    await response.json();

                if (!response.ok) {
                    alert(
                        data.message ||
                        "Failed to remove saved job."
                    );

                    return;
                }

                setSavedJobs(
                    savedJobs.filter(
                        (id) => id !== jobId
                    )
                );

                alert(
                    "Job removed from saved jobs."
                );
            }

            // SAVE JOB
            else {
                const response = await fetch(
                    `${API_URL}/api/saved-jobs`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            jobId: jobId,
                            studentEmail:
                                currentUser.email
                        })
                    }
                );

                const data =
                    await response.json();

                if (!response.ok) {
                    alert(
                        data.message ||
                        "Failed to save job."
                    );

                    return;
                }

                setSavedJobs([
                    ...savedJobs,
                    jobId
                ]);

                alert(
                    "Job saved successfully!"
                );
            }
        } catch (error) {
            console.error(
                "Saved job error:",
                error
            );

            alert(
                "Unable to update saved job. Please try again."
            );
        }
    };

    // ==================================================
    // APPLY FOR JOB
    // ==================================================

    const handleApplyJob = async (job) => {
        const currentUserData =
            localStorage.getItem("currentUser");

        // ------------------------------------------
        // CHECK LOGIN
        // ------------------------------------------

        if (!currentUserData) {
            alert(
                "Please login as a student to apply for this job."
            );

            navigate("/login");
            return;
        }

        let currentUser;

        try {
            currentUser =
                JSON.parse(currentUserData);
        } catch (error) {
            console.error(
                "Invalid user data:",
                error
            );

            localStorage.removeItem(
                "currentUser"
            );

            alert(
                "Please login as a student to apply for this job."
            );

            navigate("/login");
            return;
        }

        // ------------------------------------------
        // CHECK STUDENT ROLE
        // ------------------------------------------

        if (currentUser.role !== "student") {
            alert(
                "Please login as a student to apply for jobs."
            );

            return;
        }

        // ------------------------------------------
        // GET JOB ID
        // ------------------------------------------

        const jobId =
            job._id?.toString() ||
            job.id?.toString();

        // ------------------------------------------
        // GET JOB DETAILS
        // Supports multiple possible field names
        // ------------------------------------------

        const jobTitle =
            job.title ||
            job.jobTitle ||
            job.position ||
            "";

        const company =
            job.company ||
            job.companyName ||
            "";

        const jobLocation =
            job.location ||
            job.jobLocation ||
            "";

        const studentEmail =
            currentUser.email ||
            "";

        const studentName =
            currentUser.fullName ||
            currentUser.name ||
            "";

        // ------------------------------------------
        // DEBUG INFORMATION
        // ------------------------------------------

        console.log(
            "Applying for job:",
            {
                jobId,
                jobTitle,
                company,
                jobLocation,
                studentEmail,
                studentName,
                originalJob: job
            }
        );

        // ------------------------------------------
        // CHECK REQUIRED DETAILS
        // ------------------------------------------

        if (
            !jobId ||
            !jobTitle ||
            !company ||
            !jobLocation ||
            !studentEmail
        ) {
            console.error(
                "Missing application details:",
                {
                    jobId,
                    jobTitle,
                    company,
                    jobLocation,
                    studentEmail
                }
            );

            alert(
                "Required application details are missing."
            );

            return;
        }

        // ------------------------------------------
        // SEND APPLICATION TO BACKEND
        // ------------------------------------------

        try {
            const response =
                await fetch(
                    `${API_URL}/api/applications`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            jobId: jobId,

                            job: jobTitle,

                            company:
                                company,

                            location:
                                jobLocation,

                            studentEmail:
                                studentEmail,

                            studentName:
                                studentName
                        })
                    }
                );

            const data =
                await response.json();

            console.log(
                "Application response:",
                data
            );

            // --------------------------------------
            // BACKEND ERROR
            // --------------------------------------

            if (!response.ok) {
                alert(
                    data.message ||
                    "Failed to submit application."
                );

                return;
            }

            // --------------------------------------
            // SUCCESS
            // --------------------------------------

            alert(
                "Application submitted successfully!"
            );

            navigate("/applications");

        } catch (error) {
            console.error(
                "Application submission error:",
                error
            );

            alert(
                "Unable to submit application. Please try again."
            );
        }
    };

    // ==================================================
    // FILTER JOBS
    // ==================================================

    const filteredJobs =
        jobs.filter((job) => {
            const searchText =
                search.toLowerCase();

            const matchesSearch =
                job.title
                    ?.toLowerCase()
                    .includes(searchText) ||

                job.company
                    ?.toLowerCase()
                    .includes(searchText) ||

                job.skills?.some((skill) =>
                    skill
                        .toLowerCase()
                        .includes(searchText)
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

    // ==================================================
    // UI
    // ==================================================

    return (
        <div className="find-jobs-page">

            {/* HEADER */}

            <header className="find-jobs-header">

                <div className="find-jobs-logo">

                    <i className="fa-solid fa-briefcase"></i>

                    <span>
                        Smart Job Portal
                    </span>

                </div>

                <Link
                    to="/student-dashboard"
                    className="back-dashboard"
                >
                    <i className="fa-solid fa-arrow-left"></i>

                    Dashboard
                </Link>

            </header>

            {/* MAIN */}

            <main className="find-jobs-content">

                {/* TITLE */}

                <div className="find-jobs-title">

                    <p>
                        JOB SEARCH
                    </p>

                    <h1>
                        Find Your Next Opportunity
                    </h1>

                    <span>
                        Search and discover jobs that match your
                        skills and career goals.
                    </span>

                </div>

                {/* SEARCH BOX */}

                <section className="job-search-box">

                    <div className="search-input">

                        <i className="fa-solid fa-magnifying-glass"></i>

                        <input
                            type="text"
                            placeholder="Search job title, company or skills..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="filter-input">

                        <i className="fa-solid fa-location-dot"></i>

                        <select
                            value={location}
                            onChange={(e) =>
                                setLocation(
                                    e.target.value
                                )
                            }
                        >

                            <option>
                                All Locations
                            </option>

                            <option>
                                Hyderabad
                            </option>

                            <option>
                                Bangalore
                            </option>

                            <option>
                                Chennai
                            </option>

                            <option>
                                Pune
                            </option>

                        </select>

                    </div>

                    <div className="filter-input">

                        <i className="fa-solid fa-briefcase"></i>

                        <select
                            value={jobType}
                            onChange={(e) =>
                                setJobType(
                                    e.target.value
                                )
                            }
                        >

                            <option>
                                All Types
                            </option>

                            <option>
                                Full Time
                            </option>

                            <option>
                                Internship
                            </option>

                        </select>

                    </div>

                </section>

                {/* RESULTS HEADER */}

                <div className="results-header">

                    <div>

                        <h2>
                            Available Jobs
                        </h2>

                        <p>
                            {filteredJobs.length} jobs found
                        </p>

                    </div>

                </div>

                {/* JOB LIST */}

                <section className="find-jobs-list">

                    {filteredJobs.length > 0 ? (

                        filteredJobs.map((job) => (

                            <article
                                className="find-job-card"
                                key={job.id}
                            >

                                {/* COMPANY ICON */}

                                <div className="find-job-icon">

                                    <i className="fa-solid fa-building"></i>

                                </div>

                                {/* JOB DETAILS */}

                                <div className="find-job-details">

                                    <div className="job-title-row">

                                        <div>

                                            <h3>
                                                {job.title}
                                            </h3>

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

                                        {job.skills?.map(
                                            (skill, index) => (

                                                <span
                                                    key={index}
                                                >
                                                    {skill}
                                                </span>

                                            )
                                        )}

                                    </div>

                                </div>

                                {/* ACTIONS */}

                                <div className="find-job-actions">

                                    <span className="posted-date">

                                        Posted:{" "}

                                        {formatJobDate(
                                            job.createdAt
                                        )}

                                    </span>

                                    {/* SAVE */}

                                    <button
                                        className={`save-job-btn ${
                                            savedJobs.includes(
                                                job.id
                                            )
                                                ? "saved"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleSaveJob(
                                                job
                                            )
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

                                    {/* APPLY */}

                                    <button
                                        className="apply-btn"
                                        onClick={() =>
                                            handleApplyJob(
                                                job
                                            )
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

                            <h3>
                                No jobs found
                            </h3>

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