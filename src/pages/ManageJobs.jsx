import React, { useEffect, useState } from "react";
import "./ManageJobs.css";
import { API_URL } from "../api";

const ManageJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const [editingJob, setEditingJob] = useState(null);

    const [editForm, setEditForm] = useState({
        title: "",
        company: "",
        location: "",
        type: "",
        salary: "",
        experience: "",
        skills: "",
        description: ""
    });

    // =====================================================
    // FETCH JOBS + APPLICATIONS
    // =====================================================

    useEffect(() => {
        const fetchRecruiterData = async () => {
            try {
                const currentUser = JSON.parse(
                    localStorage.getItem("currentUser") || "{}"
                );

                if (!currentUser.email) {
                    setJobs([]);
                    setApplications([]);
                    setLoading(false);
                    return;
                }

                const recruiterEmail = currentUser.email;

                // FETCH RECRUITER JOBS
                const jobsResponse = await fetch(
                    `${API_URL}/api/jobs/recruiter/${encodeURIComponent(
                        recruiterEmail
                    )}`
                );

                const jobsData = await jobsResponse.json();

                if (jobsResponse.ok && jobsData.success) {
                    setJobs(jobsData.jobs || []);
                } else {
                    setJobs([]);
                    console.error(
                        jobsData.message || "Failed to fetch jobs"
                    );
                }

                // FETCH RECRUITER APPLICATIONS
                const applicationsResponse = await fetch(
                    `${API_URL}/api/recruiter-applications/${encodeURIComponent(
                        recruiterEmail
                    )}`
                );

                const applicationsData =
                    await applicationsResponse.json();

                if (
                    applicationsResponse.ok &&
                    applicationsData.success
                ) {
                    setApplications(
                        applicationsData.applications || []
                    );
                } else {
                    setApplications([]);
                }
            } catch (error) {
                console.error(
                    "Fetch recruiter data error:",
                    error
                );

                setJobs([]);
                setApplications([]);

                alert(
                    "Unable to connect to the server."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRecruiterData();
    }, []);

    // =====================================================
    // DELETE JOB
    // =====================================================

    const handleDelete = async (jobId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `${API_URL}/api/jobs/${jobId}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                setJobs((prevJobs) =>
                    prevJobs.filter(
                        (job) => job._id !== jobId
                    )
                );

                alert("Job deleted successfully!");
            } else {
                alert(
                    data.message ||
                    "Failed to delete job."
                );
            }
        } catch (error) {
            console.error(
                "Delete job error:",
                error
            );

            alert(
                "Unable to connect to the server."
            );
        }
    };

    // =====================================================
    // CLOSE / REOPEN JOB
    // =====================================================

    const handleStatusChange = async (
        jobId,
        currentStatus
    ) => {
        const newStatus =
            currentStatus === "Closed"
                ? "Active"
                : "Closed";

        try {
            const response = await fetch(
                `${API_URL}/api/jobs/${jobId}/status`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                setJobs((prevJobs) =>
                    prevJobs.map((job) =>
                        job._id === jobId
                            ? {
                                  ...job,
                                  status: newStatus
                              }
                            : job
                    )
                );

                alert(
                    newStatus === "Closed"
                        ? "Job closed successfully!"
                        : "Job reopened successfully!"
                );
            } else {
                alert(
                    data.message ||
                    "Failed to update job status."
                );
            }
        } catch (error) {
            console.error(
                "Status update error:",
                error
            );

            alert(
                "Unable to connect to the server."
            );
        }
    };

    // =====================================================
    // OPEN EDIT FORM
    // =====================================================

    const handleEdit = (job) => {
        setEditingJob(job);

        setEditForm({
            title: job.title || "",
            company: job.company || "",
            location: job.location || "",
            type: job.type || "",
            salary: job.salary || "",
            experience: job.experience || "",
            skills: Array.isArray(job.skills)
                ? job.skills.join(", ")
                : job.skills || "",
            description: job.description || ""
        });
    };

    // =====================================================
    // HANDLE EDIT INPUT
    // =====================================================

    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // =====================================================
    // SAVE EDITED JOB
    // =====================================================

    const handleUpdateJob = async (e) => {
        e.preventDefault();

        if (!editingJob) return;

        try {
            const updatedJob = {
                title: editForm.title,
                company: editForm.company,
                location: editForm.location,
                type: editForm.type,
                salary: editForm.salary,
                experience: editForm.experience,
                skills: editForm.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean),
                description: editForm.description
            };

            const response = await fetch(
                `${API_URL}/api/jobs/${editingJob._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedJob)
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                setJobs((prevJobs) =>
                    prevJobs.map((job) =>
                        job._id === editingJob._id
                            ? {
                                  ...job,
                                  ...updatedJob
                              }
                            : job
                    )
                );

                setEditingJob(null);

                alert(
                    "Job updated successfully!"
                );
            } else {
                alert(
                    data.message ||
                    "Failed to update job."
                );
            }
        } catch (error) {
            console.error(
                "Update job error:",
                error
            );

            alert(
                "Unable to connect to the server."
            );
        }
    };

    // =====================================================
    // VIEW JOB
    // =====================================================

    const handleView = (job) => {
        const skills = Array.isArray(job.skills)
            ? job.skills.join(", ")
            : job.skills || "Not specified";

        alert(
            `Job Details

Title: ${job.title || "Not specified"}

Company: ${job.company || "Not specified"}

Location: ${job.location || "Not specified"}

Type: ${job.type || "Not specified"}

Salary: ${job.salary || "Not specified"}

Experience: ${job.experience || "Not specified"}

Skills: ${skills}

Description:
${job.description || "Not specified"}`
        );
    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {
        return (
            <div className="manage-jobs-container">
                <div className="loading-message">
                    Loading jobs...
                </div>
            </div>
        );
    }

    // =====================================================
    // MAIN UI
    // =====================================================

    return (
        <div className="manage-jobs-container">

            <div className="manage-jobs-header">

                <div>
                    <h1>Manage Jobs</h1>

                    <p>
                        Manage your posted jobs,
                        applications and job status.
                    </p>
                </div>

                <div className="job-summary">

                    <div className="summary-card">
                        <span>Total Jobs</span>

                        <strong>
                            {jobs.length}
                        </strong>
                    </div>

                    <div className="summary-card">
                        <span>Total Applicants</span>

                        <strong>
                            {applications.length}
                        </strong>
                    </div>

                    <div className="summary-card">
                        <span>Active Jobs</span>

                        <strong>
                            {
                                jobs.filter(
                                    (job) =>
                                        job.status !==
                                        "Closed"
                                ).length
                            }
                        </strong>
                    </div>

                    <div className="summary-card">
                        <span>Closed Jobs</span>

                        <strong>
                            {
                                jobs.filter(
                                    (job) =>
                                        job.status ===
                                        "Closed"
                                ).length
                            }
                        </strong>
                    </div>

                </div>

            </div>

            {jobs.length === 0 ? (

                <div className="no-jobs">

                    <h2>
                        No Jobs Posted Yet
                    </h2>

                    <p>
                        You have not posted any jobs.
                    </p>

                </div>

            ) : (

                <div className="jobs-list">

                    {jobs.map((job) => {

                        const jobApplicants =
                            applications.filter(
                                (application) =>
                                    String(
                                        application.jobId
                                    ) ===
                                    String(job._id)
                            ).length;

                        const skills =
                            Array.isArray(job.skills)
                                ? job.skills
                                : job.skills
                                ? [job.skills]
                                : [];

                        return (
                            <div
                                className="manage-job-card"
                                key={job._id}
                            >

                                <div className="job-card-header">

                                    <div>
                                        <h2>
                                            {job.title}
                                        </h2>

                                        <p>
                                            {job.company}
                                        </p>
                                    </div>

                                    <span
                                        className={`job-status ${
                                            job.status ===
                                            "Closed"
                                                ? "closed"
                                                : "active"
                                        }`}
                                    >
                                        {job.status ||
                                            "Active"}
                                    </span>

                                </div>

                                <div className="job-info">

                                    <span>
                                        <i className="fa-solid fa-location-dot"></i>
                                        {job.location ||
                                            "Not specified"}
                                    </span>

                                    <span>
                                        <i className="fa-solid fa-briefcase"></i>
                                        {job.type ||
                                            "Not specified"}
                                    </span>

                                    <span>
                                        <i className="fa-solid fa-money-bill"></i>
                                        {job.salary ||
                                            "Not specified"}
                                    </span>

                                    <span>
                                        <i className="fa-solid fa-user-tie"></i>
                                        {job.experience ||
                                            "Not specified"}
                                    </span>

                                    <span>
                                        <i className="fa-solid fa-users"></i>
                                        {jobApplicants}{" "}
                                        Applicants
                                    </span>

                                </div>

                                {skills.length > 0 && (

                                    <div className="job-skills">

                                        {skills.map(
                                            (
                                                skill,
                                                index
                                            ) => (
                                                <span
                                                    key={
                                                        index
                                                    }
                                                >
                                                    {
                                                        skill
                                                    }
                                                </span>
                                            )
                                        )}

                                    </div>

                                )}

                                {job.description && (

                                    <p className="job-description">
                                        {
                                            job.description
                                        }
                                    </p>

                                )}

                                <div className="job-actions">

                                    <button
                                        className="view-btn"
                                        onClick={() =>
                                            handleView(
                                                job
                                            )
                                        }
                                    >
                                        <i className="fa-solid fa-eye"></i>
                                        View
                                    </button>

                                    <button
                                        className="edit-btn"
                                        onClick={() =>
                                            handleEdit(
                                                job
                                            )
                                        }
                                    >
                                        <i className="fa-solid fa-pen"></i>
                                        Edit
                                    </button>

                                    <button
                                        className="status-btn"
                                        onClick={() =>
                                            handleStatusChange(
                                                job._id,
                                                job.status
                                            )
                                        }
                                    >
                                        <i
                                            className={`fa-solid ${
                                                job.status ===
                                                "Closed"
                                                    ? "fa-rotate-right"
                                                    : "fa-lock"
                                            }`}
                                        ></i>

                                        {job.status ===
                                        "Closed"
                                            ? "Reopen"
                                            : "Close"}
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            handleDelete(
                                                job._id
                                            )
                                        }
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                        Delete
                                    </button>

                                </div>

                            </div>
                        );
                    })}

                </div>

            )}

            {editingJob && (

                <div className="edit-modal-overlay">

                    <div className="edit-modal">

                        <div className="edit-modal-header">

                            <h2>
                                Edit Job
                            </h2>

                            <button
                                className="close-modal-btn"
                                onClick={() =>
                                    setEditingJob(
                                        null
                                    )
                                }
                            >
                                ×
                            </button>

                        </div>

                        <form
                            onSubmit={
                                handleUpdateJob
                            }
                        >

                            <div className="form-group">

                                <label>
                                    Job Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={
                                        editForm.title
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    required
                                />

                            </div>

                            <div className="form-group">

                                <label>
                                    Company
                                </label>

                                <input
                                    type="text"
                                    name="company"
                                    value={
                                        editForm.company
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    required
                                />

                            </div>

                            <div className="form-group">

                                <label>
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={
                                        editForm.location
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    required
                                />

                            </div>

                            <div className="form-group">

                                <label>
                                    Job Type
                                </label>

                                <select
                                    name="type"
                                    value={
                                        editForm.type
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                >

                                    <option value="">
                                        Select Job Type
                                    </option>

                                    <option value="Full Time">
                                        Full Time
                                    </option>

                                    <option value="Part Time">
                                        Part Time
                                    </option>

                                    <option value="Internship">
                                        Internship
                                    </option>

                                    <option value="Contract">
                                        Contract
                                    </option>

                                </select>

                            </div>

                            <div className="form-group">

                                <label>
                                    Salary
                                </label>

                                <input
                                    type="text"
                                    name="salary"
                                    value={
                                        editForm.salary
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    placeholder="₹5 - 8 LPA"
                                />

                            </div>

                            <div className="form-group">

                                <label>
                                    Experience
                                </label>

                                <input
                                    type="text"
                                    name="experience"
                                    value={
                                        editForm.experience
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    placeholder="0 - 2 Years"
                                />

                            </div>

                            <div className="form-group">

                                <label>
                                    Skills
                                </label>

                                <input
                                    type="text"
                                    name="skills"
                                    value={
                                        editForm.skills
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    placeholder="React, JavaScript, HTML, CSS"
                                />

                                <small>
                                    Separate skills
                                    using commas.
                                </small>

                            </div>

                            <div className="form-group">

                                <label>
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={
                                        editForm.description
                                    }
                                    onChange={
                                        handleEditChange
                                    }
                                    rows="5"
                                ></textarea>

                            </div>

                            <div className="edit-modal-actions">

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() =>
                                        setEditingJob(
                                            null
                                        )
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-btn"
                                >
                                    <i className="fa-solid fa-check"></i>
                                    Save Changes
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default ManageJobs;