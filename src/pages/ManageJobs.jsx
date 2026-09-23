import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ManageJobs.css";

function ManageJobs() {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        const savedJobs = JSON.parse(
            localStorage.getItem("recruiterJobs") || "[]"
        );

        setJobs(savedJobs);
    }, []);

    // Delete Job
    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        const updatedJobs = jobs.filter((job) => job.id !== id);

        setJobs(updatedJobs);
        localStorage.setItem(
            "recruiterJobs",
            JSON.stringify(updatedJobs)
        );

        alert("Job deleted successfully.");
    };

    // Close / Reopen Job
    const handleStatusChange = (id) => {
        const updatedJobs = jobs.map((job) => {
            if (job.id === id) {
                return {
                    ...job,
                    status: job.status === "Active" ? "Closed" : "Active"
                };
            }

            return job;
        });

        setJobs(updatedJobs);
        localStorage.setItem(
            "recruiterJobs",
            JSON.stringify(updatedJobs)
        );
    };

    // View Job
    const handleView = (job) => {
        alert(
            `Job Title: ${job.title}\n` +
            `Company: ${job.company}\n` +
            `Location: ${job.location}\n` +
            `Job Type: ${job.jobType}\n` +
            `Salary: ${job.salary}\n` +
            `Experience: ${job.experience}\n` +
            `Applicants: ${job.applicants}\n\n` +
            `Description:\n${job.description}`
        );
    };

    return (
        <div className="manage-jobs-page">

            {/* Header */}
            <div className="manage-header">
                <div>
                    <h1>Manage Jobs</h1>
                    <p>View and manage all your posted jobs</p>
                </div>

                <button
                    className="post-job-btn"
                    onClick={() => navigate("/post-job")}
                >
                    <i className="fa-solid fa-plus"></i>
                    Post New Job
                </button>
            </div>

            {/* Statistics */}
            <div className="job-summary">

                <div className="summary-card">
                    <div className="summary-icon">
                        <i className="fa-solid fa-briefcase"></i>
                    </div>
                    <div>
                        <span>Total Jobs</span>
                        <strong>{jobs.length}</strong>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon">
                        <i className="fa-solid fa-circle-check"></i>
                    </div>
                    <div>
                        <span>Active Jobs</span>
                        <strong>
                            {jobs.filter(
                                (job) => job.status === "Active"
                            ).length}
                        </strong>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon">
                        <i className="fa-solid fa-lock"></i>
                    </div>
                    <div>
                        <span>Closed Jobs</span>
                        <strong>
                            {jobs.filter(
                                (job) => job.status === "Closed"
                            ).length}
                        </strong>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon">
                        <i className="fa-solid fa-users"></i>
                    </div>
                    <div>
                        <span>Total Applicants</span>
                        <strong>
                            {jobs.reduce(
                                (total, job) =>
                                    total + Number(job.applicants || 0),
                                0
                            )}
                        </strong>
                    </div>
                </div>

            </div>

            {/* Jobs Section */}
            <div className="jobs-container">

                <div className="jobs-container-header">
                    <h2>Your Job Postings</h2>
                    <span>{jobs.length} Jobs</span>
                </div>

                {jobs.length === 0 ? (
                    <div className="empty-jobs">
                        <i className="fa-solid fa-briefcase"></i>
                        <h3>No Jobs Posted Yet</h3>
                        <p>
                            Start by posting your first job opportunity.
                        </p>

                        <button
                            onClick={() => navigate("/post-job")}
                        >
                            <i className="fa-solid fa-plus"></i>
                            Post a Job
                        </button>
                    </div>
                ) : (
                    <div className="jobs-list">

                        {jobs.map((job) => (
                            <div className="job-card" key={job.id}>

                                {/* Job Information */}
                                <div className="job-main">

                                    <div className="job-icon">
                                        <i className="fa-solid fa-briefcase"></i>
                                    </div>

                                    <div className="job-info">
                                        <h3>{job.title}</h3>

                                        <p className="company-name">
                                            {job.company}
                                        </p>

                                        <div className="job-details">
                                            <span>
                                                <i className="fa-solid fa-location-dot"></i>
                                                {job.location}
                                            </span>

                                            <span>
                                                <i className="fa-solid fa-clock"></i>
                                                {job.jobType}
                                            </span>

                                            <span>
                                                <i className="fa-solid fa-money-bill"></i>
                                                {job.salary}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Status */}
                                    <div
                                        className={`job-status ${
                                            job.status === "Active"
                                                ? "active"
                                                : "closed"
                                        }`}
                                    >
                                        {job.status}
                                    </div>

                                </div>

                                {/* Bottom Section */}
                                <div className="job-bottom">

                                    <div className="job-meta">
                                        <span>
                                            <i className="fa-solid fa-users"></i>
                                            {job.applicants || 0} Applicants
                                        </span>

                                        <span>
                                            <i className="fa-solid fa-calendar"></i>
                                            Posted {job.postedDate}
                                        </span>
                                    </div>

                                    {/* Actions */}
                                    <div className="job-actions">

                                        <button
                                            className="view-btn"
                                            onClick={() =>
                                                handleView(job)
                                            }
                                        >
                                            <i className="fa-solid fa-eye"></i>
                                            View
                                        </button>

                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                alert(
                                                    "Edit Job feature will be added next."
                                                )
                                            }
                                        >
                                            <i className="fa-solid fa-pen"></i>
                                            Edit
                                        </button>

                                        <button
                                            className="status-btn"
                                            onClick={() =>
                                                handleStatusChange(job.id)
                                            }
                                        >
                                            <i className="fa-solid fa-power-off"></i>
                                            {job.status === "Active"
                                                ? "Close"
                                                : "Reopen"}
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                handleDelete(job.id)
                                            }
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default ManageJobs;