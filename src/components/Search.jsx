import { useState } from "react";

function Search() {
    const [jobTitle, setJobTitle] = useState("");
    const [location, setLocation] = useState("");
    const [skills, setSkills] = useState("");
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);

    const jobs = [
        {
            title: "Data Analyst",
            company: "TCS",
            location: "Hyderabad",
            skills: "Python, Tableau, SQL"
        },
        {
            title: "Software Developer",
            company: "Infosys",
            location: "Hyderabad",
            skills: "Java, React, JavaScript"
        },
        {
            title: "Python Developer",
            company: "Wipro",
            location: "Bangalore",
            skills: "Python, Flask, SQL"
        },
        {
            title: "Web Developer",
            company: "Accenture",
            location: "Hyderabad",
            skills: "HTML, CSS, JavaScript"
        },
        {
            title: "Data Scientist",
            company: "Deloitte",
            location: "Bangalore",
            skills: "Python, Machine Learning"
        }
    ];

    const handleSearch = () => {
        const title = jobTitle.toLowerCase().trim();
        const place = location.toLowerCase().trim();
        const skill = skills.toLowerCase().trim();

        const filteredJobs = jobs.filter((job) => {

            const titleMatch =
                !title ||
                job.title.toLowerCase().includes(title);

            const locationMatch =
                !place ||
                job.location.toLowerCase().includes(place);

            const skillMatch =
                !skill ||
                job.skills.toLowerCase().includes(skill);

            return titleMatch && locationMatch && skillMatch;
        });

        setResults(filteredJobs);
        setSearched(true);
    };

    return (
        <section className="search-section" id="jobs">

            <div className="search-box">

                {/* Job Title */}
                <div className="input-group">
                    <i className="fa-solid fa-briefcase"></i>

                    <input
                        type="text"
                        placeholder="Job Title"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                    />
                </div>


                {/* Location */}
                <div className="input-group">
                    <i className="fa-solid fa-location-dot"></i>

                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>


                {/* Skills */}
                <div className="input-group">
                    <i className="fa-solid fa-code"></i>

                    <input
                        type="text"
                        placeholder="Skills"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                    />
                </div>


                {/* Search Button */}
                <button
                    id="searchBtn"
                    onClick={handleSearch}
                >
                    <i className="fa-solid fa-magnifying-glass"></i>
                    Search Jobs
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

                            {results.map((job, index) => (
                                <div
                                    className="job-card"
                                    key={index}
                                >

                                    <div className="job-icon">
                                        <i className="fa-solid fa-briefcase"></i>
                                    </div>

                                    <div className="job-info">

                                        <h3>{job.title}</h3>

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
                                            {job.skills}
                                        </span>

                                    </div>

                                    <button className="apply-btn">
                                        Apply Now
                                    </button>

                                </div>
                            ))}

                        </div>
                    )}

                </div>
            )}

        </section>
    );
}

export default Search;