import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PostJob.css";

function PostJob() {
    const navigate = useNavigate();

    const [job, setJob] = useState({
        title: "",
        company: "",
        location: "",
        jobType: "",
        salary: "",
        experience: "",
        skills: "",
        description: ""
    });

    const handleChange = (e) => {
        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const existingJobs = JSON.parse(
            localStorage.getItem("recruiterJobs") || "[]"
        );

        const newJob = {
            id: Date.now(),
            ...job,
            skills: job.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter((skill) => skill !== ""),
            applicants: 0,
            status: "Active",
            postedDate: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
            })
        };

        localStorage.setItem(
            "recruiterJobs",
            JSON.stringify([...existingJobs, newJob])
        );

        alert("Job posted successfully!");

        navigate("/recruiter-dashboard");
    };

    return (
        <div className="post-job-page">

            {/* Header */}
            <header className="post-job-header">
                <div>
                    <h1>Post a Job</h1>
                    <p>Create a new job opportunity for candidates.</p>
                </div>

                <button
                    className="back-dashboard-btn"
                    onClick={() => navigate("/recruiter-dashboard")}
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Dashboard
                </button>
            </header>

            {/* Form */}
            <main className="post-job-container">

                <div className="post-job-card">

                    <div className="form-heading">
                        <i className="fa-solid fa-briefcase"></i>

                        <div>
                            <h2>Job Details</h2>
                            <p>
                                Enter the details of the position you want
                                to post.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-row">

                            <div className="form-group">
                                <label>Job Title</label>

                                <input
                                    type="text"
                                    name="title"
                                    placeholder="e.g. Software Developer"
                                    value={job.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Company Name</label>

                                <input
                                    type="text"
                                    name="company"
                                    placeholder="e.g. Infosys"
                                    value={job.company}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-row">

                            <div className="form-group">
                                <label>Location</label>

                                <input
                                    type="text"
                                    name="location"
                                    placeholder="e.g. Hyderabad"
                                    value={job.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Job Type</label>

                                <select
                                    name="jobType"
                                    value={job.jobType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select job type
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

                                    <option value="Remote">
                                        Remote
                                    </option>
                                </select>
                            </div>

                        </div>

                        <div className="form-row">

                            <div className="form-group">
                                <label>Salary</label>

                                <input
                                    type="text"
                                    name="salary"
                                    placeholder="e.g. ₹5 - 10 LPA"
                                    value={job.salary}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Experience</label>

                                <input
                                    type="text"
                                    name="experience"
                                    placeholder="e.g. 0 - 2 Years"
                                    value={job.experience}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-group">
                            <label>Required Skills</label>

                            <input
                                type="text"
                                name="skills"
                                placeholder="e.g. Java, React, SQL"
                                value={job.skills}
                                onChange={handleChange}
                                required
                            />

                            <small>
                                Enter skills separated by commas.
                            </small>
                        </div>

                        <div className="form-group">
                            <label>Job Description</label>

                            <textarea
                                name="description"
                                rows="6"
                                placeholder="Describe the job role, responsibilities and requirements..."
                                value={job.description}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <div className="form-buttons">

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() =>
                                    navigate("/recruiter-dashboard")
                                }
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="post-job-btn"
                            >
                                <i className="fa-solid fa-paper-plane"></i>
                                Post Job
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
}

export default PostJob;