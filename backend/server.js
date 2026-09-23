const dns = require("dns");

// Fix DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const app = express();


// ==================================================
// MIDDLEWARE
// ==================================================

app.use(cors());
app.use(express.json());

const PORT = 5000;


// ==================================================
// MONGODB CONNECTION
// ==================================================

const client = new MongoClient(
    process.env.MONGO_URI,
    {
        serverSelectionTimeoutMS: 10000
    }
);

let db;


// ==================================================
// JOBS API
// ==================================================

// Get all jobs
app.get("/api/jobs", async (req, res) => {

    try {

        const jobs = await db
            .collection("jobs")
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json({
            success: true,
            jobs: jobs
        });

    } catch (error) {

        console.error(
            "Fetch jobs error:",
            error
        );

        res.status(500).json({
            success: false,
            message:
                "Failed to fetch jobs."
        });

    }

});


// ==================================================
// HOME API
// ==================================================

app.get("/", (req, res) => {

    res.json({
        message:
            "Smart Job Portal Backend is running!"
    });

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
                message:
                    "All fields are required."
            });

        }


        const existingUser =
            await db
                .collection("users")
                .findOne({
                    $or: [
                        {
                            email: email
                        },
                        {
                            username: username
                        }
                    ]
                });


        if (existingUser) {

            return res.status(409).json({
                message:
                    "Email or username already exists."
            });

        }


        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );


        const result =
            await db
                .collection("users")
                .insertOne({

                    fullName:
                        fullName,

                    email:
                        email,

                    username:
                        username,

                    password:
                        hashedPassword,

                    role:
                        role,

                    createdAt:
                        new Date()

                });


        res.status(201).json({

            message:
                "Registration successful!",

            userId:
                result.insertedId,

            user: {

                fullName:
                    fullName,

                email:
                    email,

                username:
                    username,

                role:
                    role

            }

        });

    } catch (error) {

        console.error(
            "Registration error:",
            error
        );

        res.status(500).json({

            message:
                "Registration failed.",

            error:
                error.message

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


        if (
            !loginId ||
            !password ||
            !role
        ) {

            return res.status(400).json({

                message:
                    "Email/username, password and role are required."

            });

        }


        const user =
            await db
                .collection("users")
                .findOne({

                    $or: [
                        {
                            email:
                                loginId
                        },
                        {
                            username:
                                loginId
                        }
                    ],

                    role:
                        role

                });


        console.log(
            "LOGIN ID:",
            loginId
        );

        console.log(
            "LOGIN ROLE:",
            role
        );

        console.log(
            "USER FOUND:",
            !!user
        );


        if (!user) {

            console.log(
                "User not found:",
                loginId,
                role
            );

            return res.status(401).json({

                message:
                    "Invalid email, password or role."

            });

        }


        // ==================================================
        // CHECK PASSWORD
        // ==================================================

        let passwordMatch = false;


        if (
            typeof user.password === "string" &&
            user.password.startsWith("$2")
        ) {

            passwordMatch =
                await bcrypt.compare(
                    password,
                    user.password
                );

        } else {

            // Support old plain-text passwords
            passwordMatch =
                password === user.password;


            // Convert old password to bcrypt
            if (passwordMatch) {

                const hashedPassword =
                    await bcrypt.hash(
                        password,
                        10
                    );


                await db
                    .collection("users")
                    .updateOne(

                        {
                            _id:
                                user._id
                        },

                        {
                            $set: {
                                password:
                                    hashedPassword
                            }
                        }

                    );


                console.log(
                    "Old password converted to bcrypt hash."
                );

            }

        }


        if (!passwordMatch) {

            console.log(
                "Password mismatch for:",
                loginId
            );

            return res.status(401).json({

                message:
                    "Invalid email, password or role."

            });

        }


        console.log(
            "Login successful:",
            loginId,
            role
        );


        res.status(200).json({

            message:
                "Login successful!",

            user: {

                id:
                    user._id,

                fullName:
                    user.fullName,

                email:
                    user.email,

                username:
                    user.username,

                role:
                    user.role

            }

        });

    } catch (error) {

        console.error(
            "Login error:",
            error
        );

        res.status(500).json({

            message:
                "Login failed.",

            error:
                error.message

        });

    }

});


// ==================================================
// APPLICATION API
// ==================================================

// Apply for a job
app.post(
    "/api/applications",
    async (req, res) => {

        try {

            const {
                jobId,
                job,
                company,
                location,
                studentEmail,
                studentName
            } = req.body;


            // Check required fields

            if (
                !jobId ||
                !job ||
                !company ||
                !location ||
                !studentEmail
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Required application details are missing."

                });

            }


            // Check duplicate application

            const existingApplication =
                await db
                    .collection(
                        "applications"
                    )
                    .findOne({

                        jobId:
                            jobId,

                        studentEmail:
                            studentEmail

                    });


            if (existingApplication) {

                return res.status(400).json({

                    success: false,

                    message:
                        "You have already applied for this job."

                });

            }


            // Create application

            const application = {

                jobId:
                    jobId,

                job:
                    job,

                company:
                    company,

                location:
                    location,

                studentEmail:
                    studentEmail,

                studentName:
                    studentName || "",

                date:
                    new Date(),

                status:
                    "Applied"

            };


            // Save application

            const result =
                await db
                    .collection(
                        "applications"
                    )
                    .insertOne(
                        application
                    );


            res.status(201).json({

                success: true,

                message:
                    "Application submitted successfully!",

                application: {

                    _id:
                        result.insertedId,

                    ...application

                }

            });

        } catch (error) {

            console.error(
                "Application error:",
                error
            );

            res.status(500).json({

                success: false,

                message:
                    "Failed to submit application.",

                error:
                    error.message

            });

        }

    }
);


// ==================================================
// GET STUDENT APPLICATIONS API
// ==================================================

app.get(
    "/api/applications/:email",
    async (req, res) => {

        try {

            const email =
                req.params.email;


            const applications =
                await db
                    .collection(
                        "applications"
                    )
                    .find({

                        studentEmail:
                            email

                    })
                    .sort({
                        date: -1
                    })
                    .toArray();


            res.status(200).json({

                success: true,

                applications:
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
// SAVED JOBS API
// ==================================================

// Save a job
app.post(
    "/api/saved-jobs",
    async (req, res) => {

        try {

            const {
                jobId,
                studentEmail
            } = req.body;


            if (
                !jobId ||
                !studentEmail
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Job ID and student email are required."

                });

            }


            // Check whether already saved

            const existingSavedJob =
                await db
                    .collection(
                        "savedJobs"
                    )
                    .findOne({

                        jobId:
                            jobId,

                        studentEmail:
                            studentEmail

                    });


            if (existingSavedJob) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Job is already saved."

                });

            }


            // Create saved job

            const savedJob = {

                jobId:
                    jobId,

                studentEmail:
                    studentEmail,

                savedAt:
                    new Date()

            };


            // Insert into MongoDB

            const result =
                await db
                    .collection(
                        "savedJobs"
                    )
                    .insertOne(
                        savedJob
                    );


            res.status(201).json({

                success: true,

                message:
                    "Job saved successfully!",

                savedJob: {

                    _id:
                        result.insertedId,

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

                error:
                    error.message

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


            if (
                !jobId ||
                !studentEmail
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Job ID and student email are required."

                });

            }


            const result =
                await db
                    .collection(
                        "savedJobs"
                    )
                    .deleteOne({

                        jobId:
                            jobId,

                        studentEmail:
                            studentEmail

                    });


            if (
                result.deletedCount === 0
            ) {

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
                    "Failed to remove saved job.",

                error:
                    error.message

            });

        }

    }
);


// ==================================================
// GET SAVED JOBS FOR STUDENT
// ==================================================

app.get(
    "/api/saved-jobs/:email",
    async (req, res) => {

        try {

            const email =
                req.params.email;


            const savedJobs =
                await db
                    .collection(
                        "savedJobs"
                    )
                    .find({

                        studentEmail:
                            email

                    })
                    .sort({
                        savedAt: -1
                    })
                    .toArray();


            res.status(200).json({

                success: true,

                savedJobs:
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
                    "Failed to fetch saved jobs.",

                error:
                    error.message

            });

        }

    }
);


// ==================================================
// PROFILE SAVE API
// ==================================================

app.post(
    "/api/profile",
    async (req, res) => {

        try {

            const {
                email,
                fullName
            } = req.body;


            if (
                !email ||
                !fullName
            ) {

                return res.status(400).json({

                    message:
                        "Email and full name are required."

                });

            }


            const existingProfile =
                await db
                    .collection(
                        "studentProfiles"
                    )
                    .findOne({

                        email:
                            email

                    });


            if (existingProfile) {

                await db
                    .collection(
                        "studentProfiles"
                    )
                    .updateOne(

                        {
                            email:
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
                    .collection(
                        "studentProfiles"
                    )
                    .insertOne({

                        ...req.body,

                        updatedAt:
                            new Date()

                    });

            }


            res.status(200).json({

                message:
                    "Profile saved successfully!",

                profile:
                    req.body

            });

        } catch (error) {

            console.error(
                "Profile error:",
                error
            );

            res.status(500).json({

                message:
                    "Profile save failed.",

                error:
                    error.message

            });

        }

    }
);


// ==================================================
// PROFILE GET API
// ==================================================

app.get(
    "/api/profile/:email",
    async (req, res) => {

        try {

            const email =
                req.params.email;


            const profile =
                await db
                    .collection(
                        "studentProfiles"
                    )
                    .findOne({

                        email:
                            email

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

                profile:
                    profile

            });

        } catch (error) {

            console.error(
                "Profile fetch error:",
                error
            );

            res.status(500).json({

                message:
                    "Profile fetch failed.",

                error:
                    error.message

            });

        }

    }
);


// ==================================================
// GET ALL USERS API
// ==================================================

app.get(
    "/api/users",
    async (req, res) => {

        try {

            const users =
                await db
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

                count:
                    users.length,

                users:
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
                    `Server running on http://localhost:${PORT}`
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


// ==================================================
// RUN SERVER
// ==================================================

startServer();