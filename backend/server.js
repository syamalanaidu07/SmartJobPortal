const dns = require("dns");

// Fix DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const app = express();

// ==================================================
// MIDDLEWARE
// ==================================================

app.use(cors());
app.use(express.json());

// Use Render's PORT in deployment, otherwise 5000 locally
const PORT = process.env.PORT || 5000;

// ==================================================
// MONGODB CONNECTION
// ==================================================

const client = new MongoClient(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000
});

let db;

// ==================================================
// HOME API
// ==================================================

app.get("/", (req, res) => {
    res.json({
        message: "Smart Job Portal Backend is running!"
    });
});

// ==================================================
// JOBS API
// ==================================================

// Get active recruiter-posted jobs for students
app.get("/api/jobs", async (req, res) => {
    try {
        const jobs = await db
            .collection("jobs")
            .find({
                recruiterEmail: {
                    $exists: true,
                    $ne: ""
                },
                status: {
                    $ne: "Closed"
                }
            })
            .sort({
                createdAt: -1
            })
            .toArray();

        res.status(200).json({
            success: true,
            jobs
        });
    } catch (error) {
        console.error("Fetch jobs error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch jobs."
        });
    }
});

// ==================================================
// POST JOB
// ==================================================

app.post("/api/jobs", async (req, res) => {
    try {
        const {
            title,
            company,
            location,
            type,
            salary,
            experience,
            skills,
            description,
            recruiterEmail
        } = req.body;

        if (
            !title ||
            !company ||
            !location ||
            !type ||
            !salary ||
            !skills
        ) {
            return res.status(400).json({
                success: false,
                message: "Required job details are missing."
            });
        }

        const job = {
            title,
            company,
            location,
            type,
            salary,
            experience: experience || "",
            skills,
            description: description || "",
            recruiterEmail: recruiterEmail || "",
            status: "Active",
            createdAt: new Date()
        };

        const result = await db
            .collection("jobs")
            .insertOne(job);

        res.status(201).json({
            success: true,
            message: "Job posted successfully!",
            job: {
                _id: result.insertedId,
                ...job
            }
        });
    } catch (error) {
        console.error("Post job error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to post job.",
            error: error.message
        });
    }
});

// ==================================================
// GET RECRUITER JOBS
// ==================================================

app.get("/api/jobs/recruiter/:email", async (req, res) => {
    try {
        const email = req.params.email;

        const jobs = await db
            .collection("jobs")
            .find({
                recruiterEmail: email
            })
            .sort({
                createdAt: -1
            })
            .toArray();

        res.status(200).json({
            success: true,
            jobs
        });
    } catch (error) {
        console.error("Fetch recruiter jobs error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch recruiter jobs."
        });
    }
});

// ==================================================
// UPDATE JOB
// ==================================================

app.put("/api/jobs/:id", async (req, res) => {
    try {
        const jobId = req.params.id;

        if (!ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        const {
            title,
            company,
            location,
            type,
            salary,
            experience,
            skills,
            description
        } = req.body;

        const result = await db
            .collection("jobs")
            .updateOne(
                {
                    _id: new ObjectId(jobId)
                },
                {
                    $set: {
                        title: title || "",
                        company: company || "",
                        location: location || "",
                        type: type || "",
                        salary: salary || "",
                        experience: experience || "",
                        skills: skills || [],
                        description: description || "",
                        updatedAt: new Date()
                    }
                }
            );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Job updated successfully."
        });
    } catch (error) {
        console.error("Update job error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update job.",
            error: error.message
        });
    }
});

// ==================================================
// DELETE JOB
// ==================================================

app.delete("/api/jobs/:id", async (req, res) => {
    try {
        const jobId = req.params.id;

        if (!ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        const result = await db
            .collection("jobs")
            .deleteOne({
                _id: new ObjectId(jobId)
            });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Job deleted successfully."
        });
    } catch (error) {
        console.error("Delete job error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete job.",
            error: error.message
        });
    }
});

// ==================================================
// UPDATE JOB STATUS
// ==================================================

app.put("/api/jobs/:id/status", async (req, res) => {
    try {
        const jobId = req.params.id;
        const { status } = req.body;

        if (!ObjectId.isValid(jobId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required."
            });
        }

        const result = await db
            .collection("jobs")
            .updateOne(
                {
                    _id: new ObjectId(jobId)
                },
                {
                    $set: {
                        status,
                        updatedAt: new Date()
                    }
                }
            );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Job status updated successfully."
        });
    } catch (error) {
        console.error("Update job status error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update job status."
        });
    }
});

// ==================================================
// REGISTER API
// ==================================================

app.post("/api/register", async (req, res) => {
    try {
        const {
            fullName,
            email,
            username,
            password,
            role
        } = req.body;

        if (
            !fullName ||
            !email ||
            !username ||
            !password ||
            !role
        ) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const existingUser = await db
            .collection("users")
            .findOne({
                $or: [
                    { email },
                    { username }
                ]
            });

        if (existingUser) {
            return res.status(409).json({
                message: "Email or username already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        const result = await db
            .collection("users")
            .insertOne({
                fullName,
                email,
                username,
                password: hashedPassword,
                role,
                createdAt: new Date()
            });

        res.status(201).json({
            message: "Registration successful!",
            userId: result.insertedId,
            user: {
                fullName,
                email,
                username,
                role
            }
        });
    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            message: "Registration failed.",
            error: error.message
        });
    }
});

// ==================================================
// LOGIN API
// ==================================================

app.post("/api/login", async (req, res) => {
    try {
        const {
            loginId,
            password,
            role
        } = req.body;

        if (!loginId || !password || !role) {
            return res.status(400).json({
                message:
                    "Email/username, password and role are required."
            });
        }

        const user = await db
            .collection("users")
            .findOne({
                $or: [
                    { email: loginId },
                    { username: loginId }
                ],
                role
            });

        if (!user) {
            return res.status(401).json({
                message:
                    "Invalid email, password or role."
            });
        }

        let passwordMatch = false;

        if (
            typeof user.password === "string" &&
            user.password.startsWith("$2")
        ) {
            passwordMatch = await bcrypt.compare(
                password,
                user.password
            );
        } else {
            passwordMatch =
                password === user.password;

            if (passwordMatch) {
                const hashedPassword =
                    await bcrypt.hash(password, 10);

                await db
                    .collection("users")
                    .updateOne(
                        {
                            _id: user._id
                        },
                        {
                            $set: {
                                password:
                                    hashedPassword
                            }
                        }
                    );
            }
        }

        if (!passwordMatch) {
            return res.status(401).json({
                message:
                    "Invalid email, password or role."
            });
        }

        res.status(200).json({
            message: "Login successful!",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                username: user.username,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Login failed.",
            error: error.message
        });
    }
});

// ==================================================
// APPLY FOR JOB
// ==================================================

app.post("/api/applications", async (req, res) => {
    try {
        const {
            jobId,
            job,
            company,
            location,
            studentEmail,
            studentName
        } = req.body;

        // Check required details
        if (
            !jobId ||
            !job ||
            !company ||
            !location ||
            !studentEmail
        ) {
            return res.status(400).json({
                success: false,
                message: "Please login as a student to apply for this job."
            });
        }

        // Check if the student already applied
        const existingApplication = await db
            .collection("applications")
            .findOne({
                jobId,
                studentEmail
            });

        if (existingApplication) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job."
            });
        }

        // Create application
        const application = {
            jobId,
            job,
            company,
            location,
            studentEmail,
            studentName: studentName || "",
            date: new Date(),
            status: "Applied"
        };

        // Save application in MongoDB
        const result = await db
            .collection("applications")
            .insertOne(application);

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully!",
            application: {
                _id: result.insertedId,
                ...application
            }
        });

    } catch (error) {
        console.error("Application error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit application.",
            error: error.message
        });
    }
});
// ==================================================
// GET STUDENT APPLICATIONS
// ==================================================

app.get(
    "/api/applications/:email",
    async (req, res) => {
        try {
            const applications = await db
                .collection("applications")
                .find({
                    studentEmail: req.params.email
                })
                .sort({
                    date: -1
                })
                .toArray();

            res.status(200).json({
                success: true,
                applications
            });
        } catch (error) {
            console.error(
                "Fetch applications error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to fetch applications."
            });
        }
    }
);

// ==================================================
// GET RECRUITER APPLICATIONS
// ==================================================

app.get(
    "/api/recruiter-applications/:email",
    async (req, res) => {
        try {
            const recruiterEmail =
                req.params.email;

            const recruiterJobs = await db
                .collection("jobs")
                .find({
                    recruiterEmail
                })
                .toArray();

            const jobIds = recruiterJobs.map(
                job => job._id.toString()
            );

            const applications = await db
                .collection("applications")
                .find({
                    jobId: {
                        $in: jobIds
                    }
                })
                .sort({
                    date: -1
                })
                .toArray();

            res.status(200).json({
                success: true,
                applications
            });
        } catch (error) {
            console.error(
                "Fetch recruiter applications error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to fetch recruiter applications."
            });
        }
    }
);

// ==================================================
// UPDATE APPLICATION STATUS
// ==================================================

app.put(
    "/api/applications/:id/status",
    async (req, res) => {
        try {
            const applicationId =
                req.params.id;

            const { status } = req.body;

            if (!ObjectId.isValid(applicationId)) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid application ID."
                });
            }

            if (!status) {
                return res.status(400).json({
                    success: false,
                    message: "Status is required."
                });
            }

            const result = await db
                .collection("applications")
                .updateOne(
                    {
                        _id:
                            new ObjectId(
                                applicationId
                            )
                    },
                    {
                        $set: {
                            status,
                            updatedAt:
                                new Date()
                        }
                    }
                );

            if (result.matchedCount === 0) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Application not found."
                });
            }

            res.status(200).json({
                success: true,
                message:
                    "Application status updated successfully."
            });
        } catch (error) {
            console.error(
                "Update application status error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to update application status."
            });
        }
    }
);

// ==================================================
// SAVE JOB
// ==================================================

app.post(
    "/api/saved-jobs",
    async (req, res) => {
        try {
            const {
                jobId,
                studentEmail
            } = req.body;

            if (!jobId || !studentEmail) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Job ID and student email are required."
                });
            }

            const existingSavedJob = await db
                .collection("savedJobs")
                .findOne({
                    jobId,
                    studentEmail
                });

            if (existingSavedJob) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Job is already saved."
                });
            }

            const savedJob = {
                jobId,
                studentEmail,
                savedAt: new Date()
            };

            const result = await db
                .collection("savedJobs")
                .insertOne(savedJob);

            res.status(201).json({
                success: true,
                message:
                    "Job saved successfully!",
                savedJob: {
                    _id: result.insertedId,
                    ...savedJob
                }
            });
        } catch (error) {
            console.error(
                "Save job error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to save job.",
                error: error.message
            });
        }
    }
);

// ==================================================
// REMOVE SAVED JOB
// ==================================================

app.delete(
    "/api/saved-jobs",
    async (req, res) => {
        try {
            const {
                jobId,
                studentEmail
            } = req.body;

            if (!jobId || !studentEmail) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Job ID and student email are required."
                });
            }

            const result = await db
                .collection("savedJobs")
                .deleteOne({
                    jobId,
                    studentEmail
                });

            if (result.deletedCount === 0) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Saved job not found."
                });
            }

            res.status(200).json({
                success: true,
                message:
                    "Job removed from saved jobs."
            });
        } catch (error) {
            console.error(
                "Remove saved job error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to remove saved job."
            });
        }
    }
);

// ==================================================
// GET SAVED JOBS
// ==================================================

app.get(
    "/api/saved-jobs/:email",
    async (req, res) => {
        try {
            const savedJobs = await db
                .collection("savedJobs")
                .find({
                    studentEmail:
                        req.params.email
                })
                .sort({
                    savedAt: -1
                })
                .toArray();

            res.status(200).json({
                success: true,
                savedJobs
            });
        } catch (error) {
            console.error(
                "Fetch saved jobs error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to fetch saved jobs."
            });
        }
    }
);

// ==================================================
// STUDENT PROFILE - SAVE
// ==================================================

app.post(
    "/api/profile",
    async (req, res) => {
        try {
            const {
                email,
                fullName
            } = req.body;

            if (!email || !fullName) {
                return res.status(400).json({
                    message:
                        "Email and full name are required."
                });
            }

            const existingProfile = await db
                .collection("studentProfiles")
                .findOne({
                    email
                });

            if (existingProfile) {
                await db
                    .collection("studentProfiles")
                    .updateOne(
                        {
                            email
                        },
                        {
                            $set: {
                                ...req.body,
                                updatedAt:
                                    new Date()
                            }
                        }
                    );
            } else {
                await db
                    .collection("studentProfiles")
                    .insertOne({
                        ...req.body,
                        updatedAt:
                            new Date()
                    });
            }

            res.status(200).json({
                message:
                    "Profile saved successfully!",
                profile: req.body
            });
        } catch (error) {
            console.error(
                "Profile error:",
                error
            );

            res.status(500).json({
                message:
                    "Profile save failed.",
                error: error.message
            });
        }
    }
);

// ==================================================
// STUDENT PROFILE - GET
// ==================================================

app.get(
    "/api/profile/:email",
    async (req, res) => {
        try {
            const profile = await db
                .collection("studentProfiles")
                .findOne({
                    email:
                        req.params.email
                });

            if (!profile) {
                return res.status(404).json({
                    message:
                        "Profile not found."
                });
            }

            res.status(200).json({
                message:
                    "Profile fetched successfully!",
                profile
            });
        } catch (error) {
            console.error(
                "Profile fetch error:",
                error
            );

            res.status(500).json({
                message:
                    "Profile fetch failed."
            });
        }
    }
);

// ==================================================
// RECRUITER PROFILE - UPDATE
// ==================================================

app.put(
    "/api/recruiter-profile",
    async (req, res) => {
        try {
            const {
                email,
                fullName,
                phone,
                location
            } = req.body;

            if (!email || !fullName) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Email and company name are required."
                });
            }

            const result = await db
                .collection("users")
                .updateOne(
                    {
                        email,
                        role: "recruiter"
                    },
                    {
                        $set: {
                            fullName,
                            phone: phone || "",
                            location:
                                location || "",
                            updatedAt:
                                new Date()
                        }
                    }
                );

            if (result.matchedCount === 0) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Recruiter not found."
                });
            }

            res.status(200).json({
                success: true,
                message:
                    "Recruiter profile updated successfully!"
            });
        } catch (error) {
            console.error(
                "Recruiter profile update error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to update recruiter profile."
            });
        }
    }
);

// ==================================================
// GET ALL USERS
// ==================================================

app.get(
    "/api/users",
    async (req, res) => {
        try {
            const users = await db
                .collection("users")
                .find(
                    {},
                    {
                        projection: {
                            password: 0
                        }
                    }
                )
                .toArray();

            res.status(200).json({
                success: true,
                count: users.length,
                users
            });
        } catch (error) {
            console.error(
                "Fetch users error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    "Failed to fetch users."
            });
        }
    }
);

// ==================================================
// START SERVER
// ==================================================

async function startServer() {
    try {
        console.log(
            "Connecting to MongoDB Atlas..."
        );

        await client.connect();

        db = client.db(
            "smartjobportal"
        );

        await db.command({
            ping: 1
        });

        console.log(
            "MongoDB Atlas connected successfully!"
        );

        app.listen(
            PORT,
            () => {
                console.log(
                    `Server running on port ${PORT}`
                );
            }
        );
    } catch (error) {
        console.error(
            "\nMongoDB connection failed:"
        );

        console.error(
            error.message
        );

        console.error(
            "\nPlease check MongoDB Atlas connection, network access and MONGO_URI in .env."
        );
    }
}

startServer();