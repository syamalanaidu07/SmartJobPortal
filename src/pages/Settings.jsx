import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
    const navigate = useNavigate();

    const [emailNotifications, setEmailNotifications] = useState(true);
    const [jobAlerts, setJobAlerts] = useState(true);
    const [applicationUpdates, setApplicationUpdates] = useState(true);

    const [showEmailForm, setShowEmailForm] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    const [newEmail, setNewEmail] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSave = () => {
        alert("Settings saved successfully!");
    };

    // Change Email
    const handleEmailChange = (e) => {
        e.preventDefault();

        if (!newEmail) {
            alert("Please enter a new email address.");
            return;
        }

        const profile = JSON.parse(
            localStorage.getItem("studentProfile") || "{}"
        );

        profile.email = newEmail;

        localStorage.setItem(
            "studentProfile",
            JSON.stringify(profile)
        );

        setShowEmailForm(false);
        setNewEmail("");

        alert("Email address updated successfully!");
    };

    // Change Password
    const handlePasswordChange = (e) => {
        e.preventDefault();

        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill in all password fields.");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("New password and confirm password do not match.");
            return;
        }

        if (newPassword.length < 6) {
            alert("New password must be at least 6 characters.");
            return;
        }

        localStorage.setItem(
            "studentPassword",
            newPassword
        );

        setShowPasswordForm(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");

        alert("Password changed successfully!");
    };

    return (
        <div className="settings-page">

            <div className="settings-header">
                <div>
                    <h1>Settings</h1>
                    <p>Manage your account and notification preferences.</p>
                </div>

                <button
                    className="settings-back-btn"
                    onClick={() => navigate("/student-dashboard")}
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Dashboard
                </button>
            </div>

            <div className="settings-container">

                {/* Account Settings */}
                <section className="settings-card">
                    <div className="settings-title">
                        <div className="settings-icon">
                            <i className="fa-solid fa-user"></i>
                        </div>

                        <div>
                            <h2>Account Settings</h2>
                            <p>Manage your basic account information.</p>
                        </div>
                    </div>

                    <div className="settings-row">
                        <div>
                            <h3>Profile</h3>
                            <p>Update your personal and academic information.</p>
                        </div>

                        <button
                            className="settings-action"
                            onClick={() => navigate("/student-profile")}
                        >
                            Edit Profile
                        </button>
                    </div>

                    <div className="settings-row">
                        <div>
                            <h3>Email Address</h3>
                            <p>Manage the email associated with your account.</p>
                        </div>

                        <button
                            className="settings-action"
                            onClick={() => {
                                setShowEmailForm(!showEmailForm);
                                setShowPasswordForm(false);
                            }}
                        >
                            Change Email
                        </button>
                    </div>

                    {/* Change Email Form */}
                    {showEmailForm && (
                        <form
                            className="settings-form"
                            onSubmit={handleEmailChange}
                        >
                            <label>New Email Address</label>

                            <input
                                type="email"
                                placeholder="Enter new email"
                                value={newEmail}
                                onChange={(e) =>
                                    setNewEmail(e.target.value)
                                }
                                required
                            />

                            <div className="settings-form-buttons">
                                <button
                                    type="submit"
                                    className="settings-action"
                                >
                                    Update Email
                                </button>

                                <button
                                    type="button"
                                    className="settings-cancel"
                                    onClick={() => {
                                        setShowEmailForm(false);
                                        setNewEmail("");
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}

                    <div className="settings-row">
                        <div>
                            <h3>Password</h3>
                            <p>Keep your account secure with a strong password.</p>
                        </div>

                        <button
                            className="settings-action"
                            onClick={() => {
                                setShowPasswordForm(!showPasswordForm);
                                setShowEmailForm(false);
                            }}
                        >
                            Change Password
                        </button>
                    </div>

                    {/* Change Password Form */}
                    {showPasswordForm && (
                        <form
                            className="settings-form"
                            onSubmit={handlePasswordChange}
                        >
                            <label>Current Password</label>

                            <input
                                type="password"
                                placeholder="Enter current password"
                                value={currentPassword}
                                onChange={(e) =>
                                    setCurrentPassword(e.target.value)
                                }
                                required
                            />

                            <label>New Password</label>

                            <input
                                type="password"
                                placeholder="Enter new password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(e.target.value)
                                }
                                required
                            />

                            <label>Confirm New Password</label>

                            <input
                                type="password"
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                required
                            />

                            <div className="settings-form-buttons">
                                <button
                                    type="submit"
                                    className="settings-action"
                                >
                                    Update Password
                                </button>

                                <button
                                    type="button"
                                    className="settings-cancel"
                                    onClick={() => {
                                        setShowPasswordForm(false);
                                        setCurrentPassword("");
                                        setNewPassword("");
                                        setConfirmPassword("");
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </section>

                {/* Notifications */}
                <section className="settings-card">
                    <div className="settings-title">
                        <div className="settings-icon">
                            <i className="fa-solid fa-bell"></i>
                        </div>

                        <div>
                            <h2>Notifications</h2>
                            <p>Choose which notifications you want to receive.</p>
                        </div>
                    </div>

                    <div className="notification-row">
                        <div>
                            <h3>Email Notifications</h3>
                            <p>Receive important account notifications by email.</p>
                        </div>

                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={emailNotifications}
                                onChange={(e) =>
                                    setEmailNotifications(e.target.checked)
                                }
                            />
                            <span className="slider"></span>
                        </label>
                    </div>

                    <div className="notification-row">
                        <div>
                            <h3>Job Alerts</h3>
                            <p>Get notified about new jobs matching your profile.</p>
                        </div>

                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={jobAlerts}
                                onChange={(e) =>
                                    setJobAlerts(e.target.checked)
                                }
                            />
                            <span className="slider"></span>
                        </label>
                    </div>

                    <div className="notification-row">
                        <div>
                            <h3>Application Updates</h3>
                            <p>Receive updates about your job applications.</p>
                        </div>

                        <label className="switch">
                            <input
                                type="checkbox"
                                checked={applicationUpdates}
                                onChange={(e) =>
                                    setApplicationUpdates(e.target.checked)
                                }
                            />
                            <span className="slider"></span>
                        </label>
                    </div>
                </section>

                {/* Privacy */}
                <section className="settings-card">
                    <div className="settings-title">
                        <div className="settings-icon">
                            <i className="fa-solid fa-shield-halved"></i>
                        </div>

                        <div>
                            <h2>Privacy & Security</h2>
                            <p>Control your privacy and account security.</p>
                        </div>
                    </div>

                    <div className="settings-row">
                        <div>
                            <h3>Profile Visibility</h3>
                            <p>Allow recruiters to view your profile.</p>
                        </div>

                        <label className="switch">
                            <input type="checkbox" defaultChecked />
                            <span className="slider"></span>
                        </label>
                    </div>

                    <div className="settings-row">
                        <div>
                            <h3>Resume Visibility</h3>
                            <p>Allow recruiters to access your uploaded resume.</p>
                        </div>

                        <label className="switch">
                            <input type="checkbox" defaultChecked />
                            <span className="slider"></span>
                        </label>
                    </div>
                </section>

                <button
                    className="save-settings-btn"
                    onClick={handleSave}
                >
                    <i className="fa-solid fa-check"></i>
                    Save Settings
                </button>

            </div>
        </div>
    );
}

export default Settings;