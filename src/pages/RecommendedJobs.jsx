import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecommendedJobs.css";

function RecommendedJobs() {
    const navigate = useNavigate();

    const jobs = [
        {
            id: 1,
            title: "Software Developer",
            company: "Infosys",
            location: "Hyderabad",
            type: "Full Time",
            salary: "₹4 - 7 LPA",
            skills: ["Java", "React", "JavaScript"],
            match: "95%"
        },
        {
            id: 2,
            title: "Data Analyst",
            company: "TCS",
            location: "Hyderabad",
            type: "Full Time",
            salary: "₹4 - 8 LPA",
            skills: ["Python", "SQL", "Tableau"],
            match: "92%"
        },
        {
            id: 3,
            title: "Python Developer",
            company: "Wipro",
            location: "Bangalore",
            type: "Full Time",
            salary: "₹5 - 9 LPA",
            skills: ["Python", "Flask", "SQL"],
            match: "89%"
        },
        {
            id: 4,
            title: "Frontend Developer",
            company: "Accenture",
            location: "Hyderabad",
            type: "Full Time",
            salary: "₹5 - 10 LPA",
            skills: ["HTML", "CSS", "React"],
            match: "87%"
        },
        {
            id: 5,
            title: "Data Scientist",
            company: "Deloitte",
            location: "Bangalore",
            type: "Full Time",
            salary: "₹7 - 12 LPA",
            skills: ["Python", "ML", "SQL"],
            match: "85%"
        },
        {
            id: 6,
            title: "Java Developer",
            company: "Tech Mahindra",
            location: "Chennai",
            type: "Full Time",
            salary: "₹4 - 8 LPA",
            skills: ["Java", "Spring Boot", "SQL"],
            match: "83%"
        }
    ];

    const [savedJobs, setSavedJobs] = useState(() => {
        return JSON.parse(localStorage.getItem("savedJobs")) || [];
    });

    const handleSave = (jobId) => {
        let updatedJobs;

        if (savedJobs.includes(jobId)) {
            updatedJobs = savedJobs.filter(id => id !== jobId);
        } else {
            updatedJobs = [...savedJobs, jobId];
        }

        setSavedJobs(updatedJobs);
        localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
    };

    const handleApply = (job) => {
    const existingApplications = JSON.parse(
        localStorage.getItem("applications") || "[]"
    );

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

    navigate("/applications");
};
    return (
        <div className="recommended-page">

            {/* Header */}
            <header className="recommended-header">
                <div className="recommended-header-content">

                    <div>
                        <h1>Recommended Jobs</h1>
                        <p>
                            Jobs selected based on your profile, skills and
                            career interests.
                        </p>
                    </div>

                    <button
                        className="back-dashboard"
                        onClick={() => navigate("/student-dashboard")}
                    >
                        <i className="fa-solid fa-arrow-left"></i>
                        Dashboard
                    </button>

                </div>
            </header>


            {/* Main Content */}
            <main className="recommended-container">

                {/* Recommendation Info */}
                <div className="recommendation-info">
                    <div className="recommendation-icon">
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                    </div>

                    <div>
                        <h3>Smart Recommendations</h3>
                        <p>
                            These jobs are recommended based on your skills,
                            education and career preferences.
                        </p>
                    </div>
                </div>


                {/* Job Count */}
                <div className="jobs-heading">
                    <h2>Jobs For You</h2>
                    <span>{jobs.length} Jobs Found</span>
                </div>


                {/* Jobs */}
                <div className="recommended-jobs-grid">

                    {jobs.map((job) => (

                        <div className="recommended-job-card" key={job.id}>

                            {/* Match */}
                            <div className="job-top">

                                <span className="match-badge">
                                    <i className="fa-solid fa-bolt"></i>
                                    {job.match} Match
                                </span>

                                <button
                                    className={`save-job ${
                                        savedJobs.includes(job.id)
                                            ? "saved"
                                            : ""
                                    }`}
                                    onClick={() => handleSave(job.id)}
                                    title="Save Job"
                                >
                                    <i
                                        className={
                                            savedJobs.includes(job.id)
                                                ? "fa-solid fa-bookmark"
                                                : "fa-regular fa-bookmark"
                                        }
                                    ></i>
                                </button>

                            </div>


                            {/* Company Icon */}
                            <div className="company-icon">
                                <i className="fa-solid fa-building"></i>
                            </div>


                            {/* Job Details */}
                            <h3>{job.title}</h3>

                            <h4>{job.company}</h4>

                            <div className="job-location">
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
                            <div className="job-salary">
                                <i className="fa-solid fa-indian-rupee-sign"></i>
                                {job.salary}
                            </div>


                            {/* Skills */}
                            <div className="job-skills">

                                {job.skills.map((skill) => (
                                    <span key={skill}>
                                        {skill}
                                    </span>
                                ))}

                            </div>


                            {/* Buttons */}
                            <div className="job-actions">

                                <button
                                    className="apply-button"
                                    onClick={() => handleApply(job)}
                                >
                                    Apply Now
                                </button>

                                <button
                                    className="details-button"
                                    onClick={() =>
                                        alert(
                                            `${job.title}\n${job.company}\n${job.location}`
                                        )
                                    }
                                >
                                    View Details
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </main>

        </div>
    );
}

export default RecommendedJobs;