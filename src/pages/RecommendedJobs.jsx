import React, { useEffect, useState } from "react";
import "./RecommendedJobs.css";
import { API_URL } from "../api";

const RecommendedJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    const studentEmail = currentUser?.email;

    // Convert skills into a clean array
    const normalizeSkills = (skills) => {
        if (!skills) return [];

        if (Array.isArray(skills)) {
            return skills
                .map((skill) => String(skill).trim().toLowerCase())
                .filter(Boolean);
        }

        return String(skills)
            .split(",")
            .map((skill) => skill.trim().toLowerCase())
            .filter(Boolean);
    };

    // Calculate skill match percentage
    const calculateMatch = (studentSkills, jobSkills) => {
        if (
            studentSkills.length === 0 ||
            jobSkills.length === 0
        ) {
            return 0;
        }

        const matchedSkills = studentSkills.filter(
            (studentSkill) =>
                jobSkills.some(
                    (jobSkill) =>
                        studentSkill === jobSkill ||
                        studentSkill.includes(jobSkill) ||
                        jobSkill.includes(studentSkill)
                )
        );

        return Math.round(
            (matchedSkills.length / studentSkills.length) * 100
        );
    };

    // Fetch recommended jobs
    const fetchRecommendedJobs = async () => {
        try {
            setLoading(true);

            const [
                jobsResponse,
                profileResponse,
                savedResponse
            ] = await Promise.all([
                fetch(`${API_URL}/api/jobs`),
                fetch(`${API_URL}/api/profile/${studentEmail}`),
                fetch(`${API_URL}/api/saved-jobs/${studentEmail}`)
            ]);

            const jobsData = await jobsResponse.json();
            const profileData = await profileResponse.json();
            const savedData = await savedResponse.json();

            // Get jobs from database
            const allJobs = jobsData.success
                ? jobsData.jobs || []
                : [];

            // Backend returns profile inside "profile"
            const studentProfile =
                profileData.profile || null;

            setProfile(studentProfile);

            // Get saved jobs
            const saved = savedData.success
                ? savedData.savedJobs || []
                : [];

            setSavedJobs(saved);

            // Get student's skills
            const studentSkills = normalizeSkills(
                studentProfile?.skills
            );

            console.log(
                "Student profile:",
                studentProfile
            );

            console.log(
                "Student skills:",
                studentSkills
            );

            // Calculate match percentage
            const recommended = allJobs.map((job) => {
                const jobSkills = normalizeSkills(
                    job.skills
                );

                const matchPercentage = calculateMatch(
                    studentSkills,
                    jobSkills
                );

                return {
                    ...job,
                    matchPercentage
                };
            });

            // Highest matching jobs first
            recommended.sort(
                (a, b) =>
                    b.matchPercentage -
                    a.matchPercentage
            );

            setJobs(recommended);

        } catch (error) {
            console.error(
                "Error loading recommended jobs:",
                error
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (studentEmail) {
            fetchRecommendedJobs();
        }
    }, [studentEmail]);

    // Check whether job is saved
    const isSaved = (jobId) => {
        return savedJobs.some(
            (saved) =>
                String(saved.jobId) ===
                String(jobId)
        );
    };

    // Save / Unsave job
    const handleSaveJob = async (job) => {
        try {
            if (isSaved(job._id)) {

                const response = await fetch(
                    `${API_URL}/api/saved-jobs`,
                    {
                        method: "DELETE",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body: JSON.stringify({
                            studentEmail,
                            jobId: job._id
                        })
                    }
                );

                const data =
                    await response.json();

                if (data.success) {
                    setSavedJobs((prev) =>
                        prev.filter(
                            (saved) =>
                                String(
                                    saved.jobId
                                ) !==
                                String(job._id)
                        )
                    );
                }

            } else {

                const response = await fetch(
                    `${API_URL}/api/saved-jobs`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body: JSON.stringify({
                            studentEmail,
                            jobId: job._id
                        })
                    }
                );

                const data =
                    await response.json();

                if (data.success) {
                    setSavedJobs((prev) => [
                        ...prev,
                        {
                            jobId: job._id
                        }
                    ]);
                }
            }

        } catch (error) {
            console.error(
                "Save job error:",
                error
            );
        }
    };

    // Apply for job
    const handleApply = async (job) => {
        try {
            const response = await fetch(
                `${API_URL}/api/applications`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    },
                    body: JSON.stringify({
                        jobId: job._id,
                        job: job.title,
                        company: job.company,
                        location: job.location,
                        studentEmail,
                        studentName:
                            currentUser?.fullName ||
                            currentUser?.name ||
                            "Student",
                        status: "Applied"
                    })
                }
            );

            const data =
                await response.json();

            if (data.success) {
                alert(
                    "Application submitted successfully!"
                );
            } else {
                alert(
                    data.message ||
                    "Failed to apply."
                );
            }

        } catch (error) {
            console.error(
                "Apply error:",
                error
            );

            alert(
                "Something went wrong while applying."
            );
        }
    };

    if (loading) {
        return (
            <div className="recommended-jobs-page">
                <h2>Recommended Jobs</h2>

                <p>
                    Loading recommended jobs...
                </p>
            </div>
        );
    }

    return (
        <div className="recommended-jobs-page">

            <div className="recommended-header">

                <h2>
                    Recommended Jobs
                </h2>

                <p>
                    Jobs are sorted based on how
                    closely they match your skills.
                </p>

            </div>

            {jobs.length === 0 ? (

                <div className="no-jobs">

                    <h3>
                        No jobs available
                    </h3>

                    <p>
                        Check again later for new
                        opportunities.
                    </p>

                </div>

            ) : (

                <div className="recommended-jobs-list">

                    {jobs.map((job) => (

                        <div
                            className="recommended-job-card"
                            key={job._id}
                        >

                            <div className="job-card-header">

                                <div>

                                    <h3>
                                        {job.title}
                                    </h3>

                                    <p>
                                        {job.company}
                                    </p>

                                </div>

                                <button
                                    className="save-btn"
                                    onClick={() =>
                                        handleSaveJob(job)
                                    }
                                >

                                    <i
                                        className={
                                            isSaved(job._id)
                                                ? "fa-solid fa-bookmark"
                                                : "fa-regular fa-bookmark"
                                        }
                                    ></i>

                                </button>

                            </div>

                            <div className="job-details">

                                <span>
                                    <i className="fa-solid fa-location-dot"></i>
                                    {job.location}
                                </span>

                                <span>
                                    <i className="fa-solid fa-briefcase"></i>
                                    {job.type}
                                </span>

                                {job.salary && (
                                    <span>
                                        <i className="fa-solid fa-money-bill"></i>
                                        {job.salary}
                                    </span>
                                )}

                            </div>

                            <div className="job-skills">

                                {normalizeSkills(
                                    job.skills
                                ).map(
                                    (skill, index) => (
                                        <span
                                            key={index}
                                        >
                                            {skill}
                                        </span>
                                    )
                                )}

                            </div>

                            <div className="match-section">

                                <strong>
                                    Skill Match:{" "}
                                    {job.matchPercentage}%
                                </strong>

                                <div className="match-bar">

                                    <div
                                        className="match-fill"
                                        style={{
                                            width: `${job.matchPercentage}%`
                                        }}
                                    ></div>

                                </div>

                            </div>

                            <button
                                className="apply-btn"
                                onClick={() =>
                                    handleApply(job)
                                }
                            >
                                Apply Now
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default RecommendedJobs;