import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

function Search() {
    const navigate = useNavigate();

    const [jobTitle, setJobTitle] = useState("");
    const [location, setLocation] = useState("");
    const [skills, setSkills] = useState("");
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        setSearched(false);

        try {
            const response = await fetch(`${API_URL}/api/jobs`);

            if (!response.ok) {
                throw new Error("Failed to fetch jobs");
            }

            const data = await response.json();
            const jobs = data.jobs || [];

            const title = jobTitle.toLowerCase().trim();
            const place = location.toLowerCase().trim();
            const skill = skills.toLowerCase().trim();

            const filteredJobs = jobs.filter((job) => {
                const jobSkills = Array.isArray(job.skills)
                    ? job.skills.join(", ")
                    : job.skills || "";

                const titleMatch =
                    !title ||
                    (job.title || "")
                        .toLowerCase()
                        .includes(title);

                const locationMatch =
                    !place ||
                    (job.location || "")
                        .toLowerCase()
                        .includes(place);

                const skillMatch =
                    !skill ||
                    jobSkills.toLowerCase().includes(skill);

                return (
                    titleMatch &&
                    locationMatch &&
                    skillMatch
                );
            });

            setResults(filteredJobs);
            setSearched(true);

        } catch (error) {
            console.error("Search jobs error:", error);

            setResults([]);
            setSearched(true);

        } finally {
            setLoading(false);
        }
    };

    // APPLY FOR JOB
    const handleApply = async (job) => {
        try {
            // Get logged-in user
            const storedUser = localStorage.getItem("currentUser");

            if (!storedUser) {
                alert("Please login as a student to apply for this job.");
                navigate("/login");
                return;
            }

            const currentUser = JSON.parse(storedUser);

            // Check student role
            if (
                currentUser.role &&
                currentUser.role.toLowerCase() !== "student"
            ) {
                alert("Only students can apply for jobs.");
                return;
            }

            const studentEmail = currentUser.email || "";
            const studentName =
                currentUser.fullName ||
                currentUser.name ||
                "";

            if (!studentEmail) {
                alert("Please login again as a student.");
                navigate("/login");
                return;
            }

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

            if (!job._id || !jobTitle || !company || !jobLocation) {
                alert("Required job details are missing.");
                return;
            }

            const applicationData = {
                jobId: job._id,
                job: jobTitle,
                company: company,
                location: jobLocation,
                studentEmail: studentEmail,
                studentName: studentName
            };

            console.log("Submitting application:", applicationData);

            const response = await fetch(
                `${API_URL}/api/applications`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(applicationData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to apply for job"
                );
            }

            alert("Application submitted successfully! 🎉");

        } catch (error) {
            console.error("Apply error:", error);
            alert(
                error.message ||
                "Something went wrong while applying."
            );
        }
    };

    return (
        <section
            className="search-section"
            id="jobs"
        >

            <div className="search-box">

                {/* Job Title */}
                <div className="input-group">
                    <i className="fa-solid fa-briefcase"></i>

                    <input
                        type="text"
                        placeholder="Job Title"
                        value={jobTitle}
                        onChange={(e) =>
                            setJobTitle(e.target.value)
                        }
                    />
                </div>

                {/* Location */}
                <div className="input-group">
                    <i className="fa-solid fa-location-dot"></i>

                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) =>
                            setLocation(e.target.value)
                        }
                    />
                </div>

                {/* Skills */}
                <div className="input-group">
                    <i className="fa-solid fa-code"></i>

                    <input
                        type="text"
                        placeholder="Skills"
                        value={skills}
                        onChange={(e) =>
                            setSkills(e.target.value)
                        }
                    />
                </div>

                {/* Search Button */}
                <button
                    id="searchBtn"
                    onClick={handleSearch}
                    disabled={loading}
                >
                    <i className="fa-solid fa-magnifying-glass"></i>

                    {loading
                        ? "Searching..."
                        : "Search Jobs"}
                </button>

            </div>

            {/* Search Results */}
            {searched && (
                <div className="search-results">

                    <h2>
                        {results.length > 0
                            ? `${results.length} Jobs Found`
                            : "No Jobs Found"}
                    </h2>

                    {results.length > 0 && (
                        <div className="job-list">

                            {results.map((job) => {

                                const jobSkills =
                                    Array.isArray(job.skills)
                                        ? job.skills.join(", ")
                                        : job.skills || "";

                                return (
                                    <div
                                        className="job-card"
                                        key={job._id}
                                    >

                                        <div className="job-icon">
                                            <i className="fa-solid fa-briefcase"></i>
                                        </div>

                                        <div className="job-info">

                                            <h3>
                                                {job.title}
                                            </h3>

                                            <p>
                                                <strong>
                                                    {job.company}
                                                </strong>
                                            </p>

                                            <span>
                                                <i className="fa-solid fa-location-dot"></i>
                                                {job.location}
                                            </span>

                                            <span>
                                                <i className="fa-solid fa-code"></i>
                                                {jobSkills}
                                            </span>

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
                                );
                            })}

                        </div>
                    )}

                </div>
            )}

        </section>
    );
}

export default Search;