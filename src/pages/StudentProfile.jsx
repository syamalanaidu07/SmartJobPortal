import { useEffect, useState } from "react";
import { API_URL } from "../api";
import "./StudentProfile.css";

function StudentProfile() {

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    const loggedInEmail = currentUser?.email || "";

    const [profile, setProfile] = useState({
        fullName: currentUser?.fullName || "",
        email: loggedInEmail,
        phone: "",
        location: "",
        college: "",
        degree: "",
        graduationYear: "",
        skills: "",
        resumeName: ""
    });

    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);

    // =========================
    // LOAD PROFILE FROM MONGODB
    // =========================

    useEffect(() => {

        const loadProfile = async () => {

            if (!loggedInEmail) {
                setLoading(false);
                return;
            }

            try {

                const response = await fetch(
                    `${API_URL}/api/profile/${encodeURIComponent(
                        loggedInEmail
                    )}`
                );

                if (response.ok) {

                    const data = await response.json();

                    const savedProfile =
                        data.profile || data;

                    setProfile({
                        fullName:
                            savedProfile.fullName ||
                            currentUser?.fullName ||
                            "",

                        email:
                            savedProfile.email ||
                            loggedInEmail,

                        phone:
                            savedProfile.phone ||
                            "",

                        location:
                            savedProfile.location ||
                            "",

                        college:
                            savedProfile.college ||
                            "",

                        degree:
                            savedProfile.degree ||
                            "",

                        graduationYear:
                            savedProfile.graduationYear ||
                            "",

                        skills:
                            savedProfile.skills ||
                            "",

                        resumeName:
                            savedProfile.resumeName ||
                            ""
                    });

                    // Backup in localStorage
                    localStorage.setItem(
                        "studentProfile",
                        JSON.stringify(savedProfile)
                    );
                }

            } catch (error) {

                console.error(
                    "Error loading profile:",
                    error
                );

                // If MongoDB profile cannot be loaded,
                // try localStorage backup

                const savedProfile =
                    JSON.parse(
                        localStorage.getItem(
                            "studentProfile"
                        )
                    );

                if (savedProfile) {
                    setProfile(savedProfile);
                }

            } finally {

                setLoading(false);

            }
        };

        loadProfile();

    }, [loggedInEmail]);


    // =========================
    // HANDLE INPUT CHANGE
    // =========================

    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

        setSaved(false);
    };


    // =========================
    // HANDLE RESUME
    // =========================

    const handleResumeChange = (e) => {

        const file = e.target.files[0];

        if (file) {

            setProfile({
                ...profile,
                resumeName: file.name
            });

            setSaved(false);
        }
    };


    // =========================
    // REMOVE RESUME
    // =========================

    const removeResume = () => {

        setProfile({
            ...profile,
            resumeName: ""
        });

        setSaved(false);
    };


    // =========================
    // SAVE PROFILE
    // =========================

    const handleSave = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                `${API_URL}/api/profile`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(profile)
                }
            );

            const data =
                await response.json();

            if (!response.ok) {

                alert(
                    data.message ||
                    "Unable to save profile."
                );

                return;
            }

            // Save backup locally
            localStorage.setItem(
                "studentProfile",
                JSON.stringify(profile)
            );

            setSaved(true);

        } catch (error) {

            console.error(
                "Profile save error:",
                error
            );

            alert(
                "Unable to connect to server. Please make sure the backend is running."
            );
        }
    };


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (
            <div className="profile-page">

                <header className="profile-header">

                    <div className="profile-logo">

                        <i className="fa-solid fa-briefcase"></i>

                        <span>
                            Smart Job Portal
                        </span>

                    </div>

                    <div className="profile-user">

                        <i className="fa-solid fa-user"></i>

                        <span>
                            Student
                        </span>

                    </div>

                </header>

                <main className="profile-content">

                    <div className="profile-title">

                        <p>
                            MY PROFILE
                        </p>

                        <h1>
                            Student Profile
                        </h1>

                        <span>
                            Loading your profile...
                        </span>

                    </div>

                </main>

            </div>
        );
    }


    return (

        <div className="profile-page">

            {/* Header */}

            <header className="profile-header">

                <div className="profile-logo">

                    <i className="fa-solid fa-briefcase"></i>

                    <span>
                        Smart Job Portal
                    </span>

                </div>

                <div className="profile-user">

                    <i className="fa-solid fa-user"></i>

                    <span>
                        Student
                    </span>

                </div>

            </header>


            <main className="profile-content">

                {/* Page Title */}

                <div className="profile-title">

                    <p>
                        MY PROFILE
                    </p>

                    <h1>
                        Student Profile
                    </h1>

                    <span>
                        Manage your personal and career information.
                    </span>

                </div>


                <form onSubmit={handleSave}>

                    {/* Profile Header Card */}

                    <section className="profile-card">

                        <div className="profile-avatar">

                            <i className="fa-solid fa-user"></i>

                        </div>

                        <div className="profile-basic">

                            <h2>
                                {
                                    profile.fullName ||
                                    "Student Name"
                                }
                            </h2>

                            <p>
                                {
                                    profile.email ||
                                    "student@example.com"
                                }
                            </p>

                        </div>

                    </section>


                    {/* Personal Information */}

                    <section className="profile-section">

                        <h2>
                            Personal Information
                        </h2>

                        <div className="profile-form">

                            <div className="profile-field">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={profile.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                />

                            </div>


                            <div className="profile-field">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={profile.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                />

                            </div>


                            <div className="profile-field">

                                <label>
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={profile.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                />

                            </div>


                            <div className="profile-field">

                                <label>
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={profile.location}
                                    onChange={handleChange}
                                    placeholder="Enter your location"
                                />

                            </div>

                        </div>

                    </section>


                    {/* Education */}

                    <section className="profile-section">

                        <h2>
                            Education
                        </h2>

                        <div className="profile-form">

                            <div className="profile-field">

                                <label>
                                    College / University
                                </label>

                                <input
                                    type="text"
                                    name="college"
                                    value={profile.college}
                                    onChange={handleChange}
                                    placeholder="Enter college name"
                                />

                            </div>


                            <div className="profile-field">

                                <label>
                                    Degree
                                </label>

                                <input
                                    type="text"
                                    name="degree"
                                    value={profile.degree}
                                    onChange={handleChange}
                                    placeholder="Enter your degree"
                                />

                            </div>


                            <div className="profile-field">

                                <label>
                                    Graduation Year
                                </label>

                                <input
                                    type="text"
                                    name="graduationYear"
                                    value={profile.graduationYear}
                                    onChange={handleChange}
                                    placeholder="Enter graduation year"
                                />

                            </div>

                        </div>

                    </section>


                    {/* Skills */}

                    <section className="profile-section">

                        <h2>
                            Skills
                        </h2>

                        <div className="profile-field">

                            <label>
                                Enter your skills
                            </label>

                            <input
                                type="text"
                                name="skills"
                                value={profile.skills}
                                onChange={handleChange}
                                placeholder="Example: Python, Java, React, SQL"
                            />

                        </div>

                        <p className="skills-help">
                            Enter multiple skills separated by commas.
                        </p>

                    </section>


                    {/* Resume */}

                    <section className="profile-section">

                        <h2>
                            Resume
                        </h2>

                        <p className="resume-description">

                            Upload your latest resume to help us
                            find suitable job opportunities for you.

                        </p>


                        <div className="resume-upload">

                            <div className="resume-icon">

                                <i className="fa-solid fa-file-arrow-up"></i>

                            </div>


                            <div className="resume-info">

                                <h3>
                                    Upload your resume
                                </h3>

                                <p>
                                    PDF, DOC or DOCX files only
                                </p>


                                <label
                                    htmlFor="resume"
                                    className="choose-resume"
                                >

                                    <i className="fa-solid fa-upload"></i>

                                    Choose Resume

                                </label>


                                <input
                                    id="resume"
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleResumeChange}
                                    hidden
                                />

                            </div>

                        </div>


                        {/* Selected Resume */}

                        {profile.resumeName && (

                            <div className="selected-resume">

                                <div className="selected-resume-info">

                                    <i className="fa-solid fa-file-lines"></i>

                                    <div>

                                        <strong>
                                            {profile.resumeName}
                                        </strong>

                                        <span>
                                            Resume selected
                                        </span>

                                    </div>

                                </div>


                                <button
                                    type="button"
                                    className="remove-resume"
                                    onClick={removeResume}
                                >

                                    <i className="fa-solid fa-trash"></i>

                                    Remove

                                </button>

                            </div>

                        )}

                    </section>


                    {/* Save */}

                    <div className="profile-actions">

                        {saved && (

                            <span className="save-message">

                                ✓ Profile saved successfully

                            </span>

                        )}


                        <button
                            type="submit"
                            className="save-profile"
                        >

                            Save Profile

                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
}

export default StudentProfile;