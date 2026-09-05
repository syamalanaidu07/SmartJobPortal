import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SavedJobs.css";

const jobs = [
    {
        id: 1,
        title: "Software Developer",
        company: "Infosys",
        location: "Hyderabad",
        type: "Full Time",
        salary: "₹4 - 7 LPA",
        skills: ["Java", "React", "JavaScript"],
    },
    {
        id: 2,
        title: "Data Analyst",
        company: "TCS",
        location: "Hyderabad",
        type: "Full Time",
        salary: "₹4 - 8 LPA",
        skills: ["Python", "SQL", "Tableau"],
    },
    {
        id: 3,
        title: "Python Developer",
        company: "Wipro",
        location: "Bangalore",
        type: "Full Time",
        salary: "₹5 - 9 LPA",
        skills: ["Python", "Flask", "SQL"],
    },
    {
        id: 4,
        title: "Frontend Developer",
        company: "Accenture",
        location: "Hyderabad",
        type: "Full Time",
        salary: "₹5 - 10 LPA",
        skills: ["HTML", "CSS", "React"],
    },
    {
        id: 5,
        title: "Data Scientist",
        company: "Deloitte",
        location: "Bangalore",
        type: "Full Time",
        salary: "₹7 - 12 LPA",
        skills: ["Python", "ML", "SQL"],
    },
    {
        id: 6,
        title: "Java Developer",
        company: "Tech Mahindra",
        location: "Chennai",
        type: "Full Time",
        salary: "₹4 - 8 LPA",
        skills: ["Java", "Spring Boot", "SQL"],
    },
    {
        id: 7,
        title: "Web Developer",
        company: "Cognizant",
        location: "Pune",
        type: "Full Time",
        salary: "₹4 - 7 LPA",
        skills: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 8,
        title: "React Developer",
        company: "Capgemini",
        location: "Bangalore",
        type: "Internship",
        salary: "₹20k - 35k/month",
        skills: ["React", "JavaScript", "CSS"],
    },
];

function SavedJobs() {
    const navigate = useNavigate();

    const [savedJobs, setSavedJobs] = useState([]);

    useEffect(() => {
        const saved =
            JSON.parse(localStorage.getItem("savedJobs")) || [];

        setSavedJobs(saved);
    }, []);

    const savedJobList = jobs.filter((job) =>
        savedJobs.includes(job.id)
    );

    // Remove job from Saved Jobs
    const removeJob = (id) => {
        const updated = savedJobs.filter(
            (jobId) => jobId !== id
        );

        setSavedJobs(updated);

        localStorage.setItem(
            "savedJobs",
            JSON.stringify(updated)
        );
    };

    // Apply for a saved job
    const applyJob = (job) => {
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

        // Create new application
        const newApplication = {
            jobId: job.id,
            job: job.title,
            company: job.company,
            location: job.location,
            date: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            }),
            status: "Applied",
        };

        // Add application
        const updatedApplications = [
            ...existingApplications,
            newApplication,
        ];

        // Save to localStorage
        localStorage.setItem(
            "applications",
            JSON.stringify(updatedApplications)
        );

        alert("Application submitted successfully!");

        // Go to My Applications
        navigate("/applications");
    };

    // View job details
    const viewDetails = (job) => {
        alert(
            `${job.title}\n${job.company}\n${job.location}\n${job.salary}`
        );
    };

    return (
        <div className="saved-page">

            {/* Header */}
            <div className="saved-header">

                <div>
                    <h1>Saved Jobs</h1>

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


            {/* Empty State */}
            {savedJobList.length === 0 ? (

                <div className="empty-saved">

                    <div className="empty-icon">
                        <i className="fa-regular fa-bookmark"></i>
                    </div>

                    <h2>No Saved Jobs</h2>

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

                    {/* Saved Jobs Count */}
                    <div className="saved-count">

                        <i className="fa-solid fa-bookmark"></i>

                        {savedJobList.length} Saved Job
                        {savedJobList.length !== 1 ? "s" : ""}

                    </div>


                    {/* Saved Jobs Grid */}
                    <div className="saved-grid">

                        {savedJobList.map((job) => (

                            <div
                                className="saved-card"
                                key={job.id}
                            >

                                {/* Job Top */}
                                <div className="job-top">

                                    <div className="company-icon">
                                        <i className="fa-solid fa-building"></i>
                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeJob(job.id)
                                        }
                                        title="Remove from saved jobs"
                                    >
                                        <i className="fa-solid fa-bookmark"></i>
                                    </button>

                                </div>


                                {/* Job Title */}
                                <h2>{job.title}</h2>

                                {/* Company */}
                                <p className="company-name">
                                    {job.company}
                                </p>


                                {/* Job Information */}
                                <div className="job-info">

                                    <span>
                                        <i className="fa-solid fa-location-dot"></i>
                                        {job.location}
                                    </span>

                                    <span>
                                        <i className="fa-solid fa-briefcase"></i>
                                        {job.type}
                                    </span>

                                </div>


                                {/* Salary */}
                                <div className="salary">

                                    <i className="fa-solid fa-money-bill-wave"></i>

                                    {job.salary}

                                </div>


                                {/* Skills */}
                                <div className="skills">

                                    {job.skills.map((skill) => (

                                        <span key={skill}>
                                            {skill}
                                        </span>

                                    ))}

                                </div>


                                {/* Buttons */}
                                <div className="job-actions">

                                    <button
                                        className="view-btn"
                                        onClick={() =>
                                            viewDetails(job)
                                        }
                                    >
                                        View Details
                                    </button>

                                    <button
                                        className="apply-btn"
                                        onClick={() =>
                                            applyJob(job)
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