import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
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
    // GET CURRENT USER
    // ==================================================

    useEffect(() => {

        const userData =
            localStorage.getItem("currentUser");

        if (userData) {

            try {

                const user =
                    JSON.parse(userData);

                setCurrentUser(user);

            } catch (error) {

                console.error(
                    "Invalid current user data:",
                    error
                );

            }

        }

    }, []);


    // ==================================================
    // FETCH JOBS
    // ==================================================

    useEffect(() => {

        const fetchJobs = async () => {

            try {

                const response =
                    await fetch(
                        "http://localhost:5000/api/jobs"
                    );

                const data =
                    await response.json();

                if (response.ok) {

                    setJobs(
                        data.jobs || []
                    );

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
    // FETCH SAVED JOBS FROM MONGODB
    // ==================================================

    useEffect(() => {

        const fetchSavedJobs = async () => {

            if (!currentUser?.email) {
                return;
            }

            try {

                const response =
                    await fetch(
                        `http://localhost:5000/api/saved-jobs/${encodeURIComponent(
                            currentUser.email
                        )}`
                    );

                const data =
                    await response.json();

                if (response.ok) {

                    const savedJobIds =
                        (data.savedJobs || []).map(
                            (savedJob) =>
                                savedJob.jobId
                        );

                    setSavedJobs(
                        savedJobIds
                    );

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


        const isAlreadySaved =
            savedJobs.includes(job.id);


        try {

            // ------------------------------------------
            // REMOVE SAVED JOB
            // ------------------------------------------

            if (isAlreadySaved) {

                const response =
                    await fetch(
                        "http://localhost:5000/api/saved-jobs",
                        {
                            method: "DELETE",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({

                                jobId: job.id,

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
                        (id) =>
                            id !== job.id
                    )
                );


                alert(
                    "Job removed from saved jobs."
                );

            }

            // ------------------------------------------
            // SAVE JOB
            // ------------------------------------------

            else {

                const response =
                    await fetch(
                        "http://localhost:5000/api/saved-jobs",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({

                                jobId: job.id,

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
                    job.id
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
            localStorage.getItem(
                "currentUser"
            );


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
                JSON.parse(
                    currentUserData
                );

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


        if (
            currentUser.role !==
            "student"
        ) {

            alert(
                "Please login as a student to apply for jobs."
            );

            navigate("/login");

            return;
        }


        try {

            const response =
                await fetch(
                    "http://localhost:5000/api/applications",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            jobId: job.id,

                            job: job.title,

                            company:
                                job.company,

                            location:
                                job.location,

                            studentEmail:
                                currentUser.email,

                            studentName:
                                currentUser.fullName

                        })

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                alert(
                    data.message ||
                    "Failed to submit application."
                );

                return;
            }


            alert(
                "Application submitted successfully!"
            );


            navigate(
                "/applications"
            );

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
        jobs.filter(
            (job) => {

                const searchText =
                    search.toLowerCase();


                const matchesSearch =
                    job.title
                        ?.toLowerCase()
                        .includes(
                            searchText
                        ) ||

                    job.company
                        ?.toLowerCase()
                        .includes(
                            searchText
                        ) ||

                    job.skills?.some(
                        (skill) =>
                            skill
                                .toLowerCase()
                                .includes(
                                    searchText
                                )
                    );


                const matchesLocation =
                    location ===
                        "All Locations" ||
                    job.location ===
                        location;


                const matchesType =
                    jobType ===
                        "All Types" ||
                    job.type ===
                        jobType;


                return (
                    matchesSearch &&
                    matchesLocation &&
                    matchesType
                );

            }
        );


    // ==================================================
    // UI
    // ==================================================

    return (

        <div className="find-jobs-page">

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


            <main className="find-jobs-content">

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


                <section className="find-jobs-list">

                    {filteredJobs.length > 0 ? (

                        filteredJobs.map(
                            (job) => (

                                <article
                                    className="find-job-card"
                                    key={job.id}
                                >

                                    <div className="find-job-icon">

                                        <i className="fa-solid fa-building"></i>

                                    </div>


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
                                                (
                                                    skill,
                                                    index
                                                ) => (

                                                    <span
                                                        key={index}
                                                    >
                                                        {skill}
                                                    </span>

                                                )
                                            )}

                                        </div>

                                    </div>


                                    <div className="find-job-actions">

                                        <span className="posted-date">

                                            {job.posted}

                                        </span>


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

                            )

                        )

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