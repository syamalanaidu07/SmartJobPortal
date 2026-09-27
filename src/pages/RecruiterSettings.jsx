import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import "./RecruiterSettings.css";

function RecruiterSettings() {

    const navigate = useNavigate();

    const [companyName, setCompanyName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [location, setLocation] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    // GET LOGGED-IN RECRUITER
    useEffect(() => {

        const currentUser = JSON.parse(
            localStorage.getItem("currentUser") || "null"
        );

        const recruiterEmail =
            currentUser?.email ||
            currentUser?.user?.email ||
            "";

        if (!recruiterEmail) {

            alert("Recruiter login information not found.");

            navigate("/login");

            return;
        }

        setEmail(recruiterEmail);


        // FETCH RECRUITER DATA
        const fetchRecruiter = async () => {

            try {

                const response = await fetch(
                    `${API_URL}/api/users`
                );

                const data = await response.json();

                if (!response.ok) {

                    throw new Error(
                        data.message || "Failed to fetch users."
                    );

                }

                const recruiter = (data.users || []).find(
                    (user) =>
                        user.email === recruiterEmail &&
                        user.role === "recruiter"
                );

                if (recruiter) {

                    setCompanyName(
                        recruiter.fullName || ""
                    );

                    setPhone(
                        recruiter.phone || ""
                    );

                    setLocation(
                        recruiter.location || ""
                    );

                } else {

                    alert("Recruiter profile not found.");

                }

            } catch (error) {

                console.error(
                    "Fetch recruiter error:",
                    error
                );

                alert(
                    "Failed to load recruiter profile."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchRecruiter();

    }, [navigate]);


    // SAVE RECRUITER PROFILE
    const handleSave = async (e) => {

        e.preventDefault();

        if (!companyName.trim()) {

            alert("Please enter company name.");

            return;
        }

        try {

            setSaving(true);

            const response = await fetch(
                `${API_URL}/api/recruiter-profile`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        email: email,

                        fullName: companyName,

                        phone: phone,

                        location: location

                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to update profile."
                );

            }

            alert(
                "Recruiter profile updated successfully!"
            );

        } catch (error) {

            console.error(
                "Save recruiter profile error:",
                error
            );

            alert(
                error.message ||
                "Failed to update recruiter profile."
            );

        } finally {

            setSaving(false);

        }

    };


    // LOADING
    if (loading) {

        return (
            <div className="recruiter-settings-page">

                <div className="recruiter-settings-container">

                    <p>Loading recruiter profile...</p>

                </div>

            </div>
        );

    }


    // UI
    return (

        <div className="recruiter-settings-page">

            <div className="recruiter-settings-container">

                {/* Header */}

                <div className="settings-header">

                    <div>

                        <h1>
                            Edit Recruiter Profile
                        </h1>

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
                                setCompanyName(
                                    e.target.value
                                )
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
                            readOnly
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
                                setPhone(
                                    e.target.value
                                )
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
                                setLocation(
                                    e.target.value
                                )
                            }
                            placeholder="Enter company location"
                        />

                    </div>


                    {/* Save */}

                    <button
                        type="submit"
                        className="save-settings-btn"
                        disabled={saving}
                    >

                        {saving
                            ? "Saving..."
                            : "Save Changes"
                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default RecruiterSettings;