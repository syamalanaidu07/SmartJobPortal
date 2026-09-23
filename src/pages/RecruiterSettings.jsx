import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecruiterSettings.css";

function RecruiterSettings() {
    const navigate = useNavigate();

    const registeredUser = JSON.parse(
        localStorage.getItem("registeredUser") || "null"
    );

    const [companyName, setCompanyName] = useState(
        localStorage.getItem("recruiterCompanyName") ||
        registeredUser?.fullName ||
        ""
    );

    const [email, setEmail] = useState(
        registeredUser?.email || ""
    );

    const [phone, setPhone] = useState(
        localStorage.getItem("recruiterPhone") || ""
    );

    const [location, setLocation] = useState(
        localStorage.getItem("recruiterLocation") || ""
    );

    const handleSave = (e) => {
        e.preventDefault();

        localStorage.setItem(
            "recruiterCompanyName",
            companyName
        );

        localStorage.setItem(
            "recruiterPhone",
            phone
        );

        localStorage.setItem(
            "recruiterLocation",
            location
        );

        alert("Recruiter profile updated successfully!");
    };

    return (
        <div className="recruiter-settings-page">

            <div className="recruiter-settings-container">

                {/* Header */}
                <div className="settings-header">

                    <div>
                        <h1>Edit Recruiter Profile</h1>
                        <p>
                            Update your company account information
                        </p>
                    </div>

                    <button
                        className="back-btn"
                        onClick={() =>
                            navigate("/recruiter-dashboard")
                        }
                    >
                        ← Back to Dashboard
                    </button>

                </div>


                {/* Settings Form */}
                <form
                    className="recruiter-settings-card"
                    onSubmit={handleSave}
                >

                    {/* Company Name */}
                    <div className="form-group">

                        <label>
                            Company Name
                        </label>

                        <input
                            type="text"
                            value={companyName}
                            onChange={(e) =>
                                setCompanyName(e.target.value)
                            }
                            placeholder="Enter company name"
                        />

                    </div>


                    {/* Email */}
                    <div className="form-group">

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            placeholder="Enter email"
                        />

                    </div>


                    {/* Phone */}
                    <div className="form-group">

                        <label>
                            Phone
                        </label>

                        <input
                            type="text"
                            value={phone}
                            onChange={(e) =>
                                setPhone(e.target.value)
                            }
                            placeholder="Enter phone number"
                        />

                    </div>


                    {/* Location */}
                    <div className="form-group">

                        <label>
                            Company Location
                        </label>

                        <input
                            type="text"
                            value={location}
                            onChange={(e) =>
                                setLocation(e.target.value)
                            }
                            placeholder="Enter company location"
                        />

                    </div>


                    {/* Save */}
                    <button
                        type="submit"
                        className="save-settings-btn"
                    >
                        Save Changes
                    </button>

                </form>

            </div>

        </div>
    );
}

export default RecruiterSettings;