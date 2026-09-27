import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "./SavedJobs.css";

function SavedJobs() {
    const navigate = useNavigate();

    const [savedJobs, setSavedJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==============================
    // GET LOGGED-IN STUDENT
    // ==============================

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const studentEmail =
        currentUser?.email ||
        currentUser?.user?.email ||
        "";

    // ==============================
    // FETCH SAVED JOBS
    // ==============================

    useEffect(() => {

        if (!studentEmail) {
            setLoading(false);
            return;
        }

        const fetchSavedJobs = async () => {

            try {

                // Get saved jobs
                const savedResponse = await fetch(
                    `${API_URL}/api/saved-jobs/${encodeURIComponent(
                        studentEmail
                    )}`
                );

                if (!savedResponse.ok) {
                    throw new Error("Failed to fetch saved jobs");
                }

                const savedData =
                    await savedResponse.json();

                const savedList =
                    savedData.savedJobs || [];

                // Get all available jobs
                const jobsResponse = await fetch(
                    `${API_URL}/api/jobs`
                );

                if (!jobsResponse.ok) {
                    throw new Error("Failed to fetch jobs");
                }

                const jobsData =
                    await jobsResponse.json();

                const allJobs =
                    jobsData.jobs || [];

                // ==============================
                // MATCH SAVED JOBS WITH JOBS
                // ==============================

                const matchedJobs = savedList
                    .map((saved) => {

                        const jobId =
                            saved.jobId ||
                            saved._id;

                        const matchingJob =
                            allJobs.find(
                                (job) =>
                                    String(job._id) ===
                                    String(jobId)
                            );

                        return matchingJob || saved;
                    })
                    .filter(
                        (job) =>
                            job &&
                            (job.title || job.job)
                    );

                setSavedJobs(matchedJobs);

            } catch (error) {

                console.error(
                    "Saved jobs error:",
                    error
                );

                setSavedJobs([]);

            } finally {

                setLoading(false);

            }
        };

        fetchSavedJobs();

    }, [studentEmail]);

    // ==============================
    // REMOVE SAVED JOB
    // ==============================

    const removeJob = async (job) => {

        try {

            const jobId =
                job._id ||
                job.jobId;

            const response = await fetch(
                `${API_URL}/api/saved-jobs`,
                {
                    method: "DELETE",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: studentEmail,
                        jobId: String(jobId)
                    })
                }
            );

            const data =
                await response.json();

            if (response.ok && data.success) {

                setSavedJobs((previousJobs) =>
                    previousJobs.filter(
                        (savedJob) =>
                            String(
                                savedJob._id ||
                                savedJob.jobId
                            ) !== String(jobId)
                    )
                );

                alert(
                    "Job removed from saved jobs."
                );

            } else {

                alert(
                    data.message ||
                    "Failed to remove saved job."
                );

            }

        } catch (error) {

            console.error(
                "Remove saved job error:",
                error
            );

            alert(
                "Unable to remove saved job."
            );

        }
    };

    // ==============================
    // APPLY FOR JOB
    // ==============================

    const applyJob = async (job) => {

        try {

            const jobId =
                job._id ||
                job.jobId;

            const response = await fetch(
                `${API_URL}/api/applications`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        jobId: String(jobId),

                        job:
                            job.title ||
                            job.job ||
                            "Job",

                        company:
                            job.company ||
                            "",

                        location:
                            job.location ||
                            "",

                        studentEmail:
                            studentEmail,

                        studentName:
                            currentUser?.fullName ||
                            currentUser?.user?.fullName ||
                            "Student"

                    })
                }
            );

            const data =
                await response.json();

            if (response.ok && data.success) {

                alert(
                    "Application submitted successfully!"
                );

                navigate("/applications");

            } else {

                alert(
                    data.message ||
                    "Failed to submit application."
                );

            }

        } catch (error) {

            console.error(
                "Apply job error:",
                error
            );

            alert(
                "Unable to apply for this job."
            );

        }
    };

    // ==============================
    // VIEW JOB DETAILS
    // ==============================

    const viewDetails = (job) => {

        alert(
            `${job.title || job.job}\n` +
            `${job.company || ""}\n` +
            `${job.location || ""}\n` +
            `${job.salary || "Salary not specified"}`
        );
    };

    // ==============================
    // LOADING
    // ==============================

    if (loading) {

        return (
            <div className="saved-page">

                <div className="empty-saved">

                    <h2>
                        Loading Saved Jobs...
                    </h2>

                </div>

            </div>
        );
    }

    // ==============================
    // PAGE
    // ==============================

    return (

        <div className="saved-page">

            {/* HEADER */}

            <div className="saved-header">

                <div>

                    <h1>
                        Saved Jobs
                    </h1>

                    <p>
                        Jobs you saved for applying later.
                    </p>

                </div>

                <button
                    className="back-btn"
                    onClick={() =>
                        navigate("/student-dashboard")
                    }
                >

                    <i className="fa-solid fa-arrow-left"></i>

                    Dashboard

                </button>

            </div>


            {/* EMPTY STATE */}

            {savedJobs.length === 0 ? (

                <div className="empty-saved">

                    <div className="empty-icon">

                        <i className="fa-regular fa-bookmark"></i>

                    </div>

                    <h2>
                        No Saved Jobs
                    </h2>

                    <p>
                        You haven't saved any jobs yet.
                        Browse jobs and save the ones you like.
                    </p>

                    <button
                        className="find-jobs-btn"
                        onClick={() =>
                            navigate("/find-jobs")
                        }
                    >

                        <i className="fa-solid fa-magnifying-glass"></i>

                        Find Jobs

                    </button>

                </div>

            ) : (

                <>

                    {/* SAVED JOB COUNT */}

                    <div className="saved-count">

                        <i className="fa-solid fa-bookmark"></i>

                        {savedJobs.length} Saved Job
                        {savedJobs.length !== 1
                            ? "s"
                            : ""}

                    </div>


                    {/* SAVED JOBS GRID */}

                    <div className="saved-grid">

                        {savedJobs.map((job) => (

                            <div
                                className="saved-card"
                                key={
                                    job._id ||
                                    job.jobId
                                }
                            >

                                {/* JOB TOP */}

                                <div className="job-top">

                                    <div className="company-icon">

                                        <i className="fa-solid fa-building"></i>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeJob(job)
                                        }
                                        title="Remove from saved jobs"
                                    >

                                        <i className="fa-solid fa-bookmark"></i>

                                    </button>

                                </div>


                                {/* JOB TITLE */}

                                <h2>
                                    {job.title ||
                                        job.job}
                                </h2>


                                {/* COMPANY */}

                                <p className="company-name">

                                    {job.company ||
                                        "Company not specified"}

                                </p>


                                {/* JOB INFORMATION */}

                                <div className="job-info">

                                    <span>

                                        <i className="fa-solid fa-location-dot"></i>

                                        {job.location ||
                                            "Location not specified"}

                                    </span>

                                    <span>

                                        <i className="fa-solid fa-briefcase"></i>

                                        {job.type ||
                                            "Job type not specified"}

                                    </span>

                                </div>


                                {/* SALARY */}

                                <div className="salary">

                                    <i className="fa-solid fa-money-bill-wave"></i>

                                    {job.salary ||
                                        "Salary not specified"}

                                </div>


                                {/* SKILLS */}

                                <div className="skills">

                                    {Array.isArray(
                                        job.skills
                                    ) ? (

                                        job.skills.map(
                                            (skill) => (

                                                <span
                                                    key={skill}
                                                >
                                                    {skill}
                                                </span>

                                            )
                                        )

                                    ) : (

                                        job.skills
                                            ? job.skills
                                                .split(",")
                                                .map(
                                                    (
                                                        skill
                                                    ) => (

                                                        <span
                                                            key={
                                                                skill.trim()
                                                            }
                                                        >
                                                            {skill.trim()}
                                                        </span>

                                                    )
                                                )
                                            : null

                                    )}

                                </div>


                                {/* BUTTONS */}

                                <div className="job-actions">

                                    <button
                                        className="view-btn"
                                        onClick={() =>
                                            viewDetails(
                                                job
                                            )
                                        }
                                    >
                                        View Details
                                    </button>

                                    <button
                                        className="apply-btn"
                                        onClick={() =>
                                            applyJob(
                                                job
                                            )
                                        }
                                    >
                                        Apply Now
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </>

            )}

        </div>
    );
}

export default SavedJobs;