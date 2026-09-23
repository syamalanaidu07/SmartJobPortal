const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

/*
  MongoDB Atlas connection
  SRV DNS is bypassed by using the Atlas server hostnames directly.
*/
const username = process.env.MONGO_USERNAME;
const password = process.env.MONGO_PASSWORD;

const mongoURI =
    `mongodb://${username}:${password}` +
    `@ac-oflbzix-shard-00-00.uyzk6gy.mongodb.net:27017,` +
    `ac-oflbzix-shard-00-01.uyzk6gy.mongodb.net:27017,` +
    `ac-oflbzix-shard-00-02.uyzk6gy.mongodb.net:27017/` +
    `smartjobportal?authSource=admin&tls=true`;

const client = new MongoClient(mongoURI, {
    serverSelectionTimeoutMS: 10000
});

async function startServer() {

    try {

        await client.connect();

        console.log("MongoDB connected successfully!");

        const db = client.db("smartjobportal");

        // Collections
        const usersCollection =
            db.collection("users");

        const profilesCollection =
            db.collection("studentProfiles");

        const jobsCollection =
            db.collection("jobs");

        const applicationsCollection =
            db.collection("applications");

        const savedJobsCollection =
            db.collection("savedJobs");

        const shortlistedCollection =
            db.collection("shortlistedCandidates");


        // =========================================
        // HOME
        // =========================================

        app.get("/", (req, res) => {

            res.json({
                message:
                    "Smart Job Portal Backend is running!"
            });

        });


        // =========================================
        // REGISTER
        // =========================================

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
                    await usersCollection.findOne({
                        $or: [
                            { email: email },
                            { username: username }
                        ]
                    });

                if (existingUser) {

                    return res.status(409).json({
                        message:
                            "Email or username already exists."
                    });

                }

                const hashedPassword =
                    await bcrypt.hash(password, 10);

                const newUser = {

                    fullName,
                    email,
                    username,
                    password: hashedPassword,
                    role,
                    createdAt: new Date()

                };

                await usersCollection.insertOne(
                    newUser
                );

                res.status(201).json({

                    message:
                        "Registration successful!"

                });

            } catch (error) {

                console.error(
                    "Registration error:",
                    error
                );

                res.status(500).json({
                    message:
                        "Server error during registration."
                });

            }

        });


        // =========================================
        // LOGIN
        // =========================================

        app.post("/api/login", async (req, res) => {

            try {

                const {
                    email,
                    password
                } = req.body;

                if (!email || !password) {

                    return res.status(400).json({
                        message:
                            "Email and password are required."
                    });

                }

                const user =
                    await usersCollection.findOne({
                        email: email
                    });

                if (!user) {

                    return res.status(401).json({
                        message:
                            "Invalid email or password."
                    });

                }

                const passwordMatch =
                    await bcrypt.compare(
                        password,
                        user.password
                    );

                if (!passwordMatch) {

                    return res.status(401).json({
                        message:
                            "Invalid email or password."
                    });

                }

                res.json({

                    message:
                        "Login successful!",

                    user: {

                        id: user._id,
                        fullName: user.fullName,
                        email: user.email,
                        username: user.username,
                        role: user.role

                    }

                });

            } catch (error) {

                console.error(
                    "Login error:",
                    error
                );

                res.status(500).json({
                    message:
                        "Server error during login."
                });

            }

        });


        // =========================================
        // SAVE / UPDATE STUDENT PROFILE
        // =========================================

        app.post("/api/profile", async (req, res) => {

            try {

                const {
                    email,
                    fullName,
                    phone,
                    location,
                    college,
                    degree,
                    graduationYear,
                    skills,
                    resumeName
                } = req.body;

                if (!email || !fullName) {

                    return res.status(400).json({
                        message:
                            "Email and full name are required."
                    });

                }

                const profileData = {

                    email,
                    fullName,
                    phone,
                    location,
                    college,
                    degree,
                    graduationYear,
                    skills,
                    resumeName,
                    updatedAt: new Date()

                };

                await profilesCollection.updateOne(

                    { email: email },

                    { $set: profileData },

                    { upsert: true }

                );

                res.json({

                    message:
                        "Profile saved successfully!"

                });

            } catch (error) {

                console.error(
                    "Profile error:",
                    error
                );

                res.status(500).json({
                    message:
                        "Server error while saving profile."
                });

            }

        });


        // =========================================
        // GET STUDENT PROFILE
        // =========================================

        app.get(
            "/api/profile/:email",
            async (req, res) => {

                try {

                    const profile =
                        await profilesCollection.findOne({
                            email: req.params.email
                        });

                    if (!profile) {

                        return res.status(404).json({
                            message:
                                "Profile not found."
                        });

                    }

                    res.json(profile);

                } catch (error) {

                    console.error(
                        "Get profile error:",
                        error
                    );

                    res.status(500).json({
                        message:
                            "Server error while fetching profile."
                    });

                }

            }
        );


        // =========================================
        // CREATE JOB
        // =========================================

        app.post("/api/jobs", async (req, res) => {

            try {

                const {
                    title,
                    company,
                    location,
                    jobType,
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
                    !recruiterEmail
                ) {

                    return res.status(400).json({
                        message:
                            "Title, company, location and recruiter email are required."
                    });

                }

                const job = {

                    title,
                    company,
                    location,
                    jobType,
                    salary,
                    experience,
                    skills,
                    description,
                    recruiterEmail,
                    applicants: 0,
                    status: "Active",
                    postedDate: new Date()

                };

                const result =
                    await jobsCollection.insertOne(job);

                res.status(201).json({

                    message:
                        "Job posted successfully!",

                    jobId: result.insertedId

                });

            } catch (error) {

                console.error(
                    "Create job error:",
                    error
                );

                res.status(500).json({
                    message:
                        "Server error while creating job."
                });

            }

        });


        // =========================================
        // GET ALL JOBS
        // =========================================

        app.get("/api/jobs", async (req, res) => {

            try {

                const jobs =
                    await jobsCollection
                        .find({})
                        .sort({ postedDate: -1 })
                        .toArray();

                res.json(jobs);

            } catch (error) {

                console.error(
                    "Get jobs error:",
                    error
                );

                res.status(500).json({
                    message:
                        "Server error while fetching jobs."
                });

            }

        });


        // =========================================
        // GET SINGLE JOB
        // =========================================

        app.get("/api/jobs/:id", async (req, res) => {

            try {

                const { ObjectId } =
                    require("mongodb");

                const job =
                    await jobsCollection.findOne({
                        _id: new ObjectId(req.params.id)
                    });

                if (!job) {

                    return res.status(404).json({
                        message:
                            "Job not found."
                    });

                }

                res.json(job);

            } catch (error) {

                res.status(400).json({
                    message:
                        "Invalid job ID."
                });

            }

        });


        // =========================================
        // UPDATE JOB
        // =========================================

        app.put("/api/jobs/:id", async (req, res) => {

            try {

                const { ObjectId } =
                    require("mongodb");

                const result =
                    await jobsCollection.updateOne(

                        {
                            _id:
                                new ObjectId(req.params.id)
                        },

                        {
                            $set: req.body
                        }

                    );

                if (result.matchedCount === 0) {

                    return res.status(404).json({
                        message:
                            "Job not found."
                    });

                }

                res.json({
                    message:
                        "Job updated successfully!"
                });

            } catch (error) {

                res.status(400).json({
                    message:
                        "Invalid job ID."
                });

            }

        });


        // =========================================
        // DELETE JOB
        // =========================================

        app.delete(
            "/api/jobs/:id",
            async (req, res) => {

                try {

                    const { ObjectId } =
                        require("mongodb");

                    const result =
                        await jobsCollection.deleteOne({

                            _id:
                                new ObjectId(req.params.id)

                        });

                    if (result.deletedCount === 0) {

                        return res.status(404).json({
                            message:
                                "Job not found."
                        });

                    }

                    res.json({
                        message:
                            "Job deleted successfully!"
                    });

                } catch (error) {

                    res.status(400).json({
                        message:
                            "Invalid job ID."
                    });

                }

            }
        );


        // =========================================
        // APPLY FOR JOB
        // =========================================

        app.post(
            "/api/applications",
            async (req, res) => {

                try {

                    const {
                        studentEmail,
                        studentName,
                        jobId,
                        jobTitle,
                        company
                    } = req.body;

                    if (
                        !studentEmail ||
                        !jobId ||
                        !jobTitle
                    ) {

                        return res.status(400).json({
                            message:
                                "Student email, job ID and job title are required."
                        });

                    }

                    const application = {

                        studentEmail,
                        studentName,
                        jobId,
                        jobTitle,
                        company,
                        appliedDate: new Date(),
                        status: "Under Review"

                    };

                    await applicationsCollection
                        .insertOne(application);

                    res.status(201).json({

                        message:
                            "Application submitted successfully!"

                    });

                } catch (error) {

                    console.error(
                        "Application error:",
                        error
                    );

                    res.status(500).json({
                        message:
                            "Server error while applying."
                    });

                }

            }
        );


        // =========================================
        // GET STUDENT APPLICATIONS
        // =========================================

        app.get(
            "/api/applications/:email",
            async (req, res) => {

                try {

                    const applications =
                        await applicationsCollection
                            .find({
                                studentEmail:
                                    req.params.email
                            })
                            .sort({
                                appliedDate: -1
                            })
                            .toArray();

                    res.json(applications);

                } catch (error) {

                    res.status(500).json({
                        message:
                            "Server error while fetching applications."
                    });

                }

            }
        );


        // =========================================
        // UPDATE APPLICATION STATUS
        // =========================================

        app.put(
            "/api/applications/:id",
            async (req, res) => {

                try {

                    const { ObjectId } =
                        require("mongodb");

                    const result =
                        await applicationsCollection
                            .updateOne(

                                {
                                    _id:
                                        new ObjectId(
                                            req.params.id
                                        )
                                },

                                {
                                    $set: {
                                        status:
                                            req.body.status
                                    }
                                }

                            );

                    if (result.matchedCount === 0) {

                        return res.status(404).json({
                            message:
                                "Application not found."
                        });

                    }

                    res.json({
                        message:
                            "Application status updated!"
                    });

                } catch (error) {

                    res.status(400).json({
                        message:
                            "Invalid application ID."
                    });

                }

            }
        );


        // =========================================
        // SAVE JOB
        // =========================================

        app.post(
            "/api/saved-jobs",
            async (req, res) => {

                try {

                    const savedJob = {

                        studentEmail:
                            req.body.studentEmail,

                        jobId:
                            req.body.jobId,

                        jobTitle:
                            req.body.jobTitle,

                        company:
                            req.body.company,

                        location:
                            req.body.location,

                        savedDate:
                            new Date()

                    };

                    await savedJobsCollection
                        .insertOne(savedJob);

                    res.status(201).json({

                        message:
                            "Job saved successfully!"

                    });

                } catch (error) {

                    res.status(500).json({
                        message:
                            "Server error while saving job."
                    });

                }

            }
        );


        // =========================================
        // GET SAVED JOBS
        // =========================================

        app.get(
            "/api/saved-jobs/:email",
            async (req, res) => {

                try {

                    const savedJobs =
                        await savedJobsCollection
                            .find({
                                studentEmail:
                                    req.params.email
                            })
                            .toArray();

                    res.json(savedJobs);

                } catch (error) {

                    res.status(500).json({
                        message:
                            "Server error while fetching saved jobs."
                    });

                }

            }
        );


        // =========================================
        // DELETE SAVED JOB
        // =========================================

        app.delete(
            "/api/saved-jobs/:id",
            async (req, res) => {

                try {

                    const { ObjectId } =
                        require("mongodb");

                    const result =
                        await savedJobsCollection
                            .deleteOne({

                                _id:
                                    new ObjectId(
                                        req.params.id
                                    )

                            });

                    res.json({

                        message:
                            "Saved job removed successfully!"

                    });

                } catch (error) {

                    res.status(400).json({
                        message:
                            "Invalid saved job ID."
                    });

                }

            }
        );


        // =========================================
        // SHORTLIST CANDIDATE
        // =========================================

        app.post(
            "/api/shortlisted",
            async (req, res) => {

                try {

                    const candidate = {

                        studentEmail:
                            req.body.studentEmail,

                        studentName:
                            req.body.studentName,

                        jobId:
                            req.body.jobId,

                        jobTitle:
                            req.body.jobTitle,

                        recruiterEmail:
                            req.body.recruiterEmail,

                        shortlistedDate:
                            new Date()

                    };

                    await shortlistedCollection
                        .insertOne(candidate);

                    res.status(201).json({

                        message:
                            "Candidate shortlisted successfully!"

                    });

                } catch (error) {

                    res.status(500).json({
                        message:
                            "Server error while shortlisting."
                    });

                }

            }
        );


        // =========================================
        // GET SHORTLISTED CANDIDATES
        // =========================================

        app.get(
            "/api/shortlisted/:email",
            async (req, res) => {

                try {

                    const candidates =
                        await shortlistedCollection
                            .find({
                                recruiterEmail:
                                    req.params.email
                            })
                            .toArray();

                    res.json(candidates);

                } catch (error) {

                    res.status(500).json({
                        message:
                            "Server error while fetching shortlisted candidates."
                    });

                }

            }
        );


        // =========================================
        // DELETE SHORTLISTED CANDIDATE
        // =========================================

        app.delete(
            "/api/shortlisted/:id",
            async (req, res) => {

                try {

                    const { ObjectId } =
                        require("mongodb");

                    await shortlistedCollection
                        .deleteOne({

                            _id:
                                new ObjectId(
                                    req.params.id
                                )

                        });

                    res.json({

                        message:
                            "Candidate removed from shortlist."

                    });

                } catch (error) {

                    res.status(400).json({
                        message:
                            "Invalid candidate ID."
                    });

                }

            }
        );


        // =========================================
        // START SERVER
        // =========================================

        app.listen(PORT, () => {

            console.log(
                `Server running on http://localhost:${PORT}`
            );

        });

    } catch (error) {

        console.error(
            "MongoDB connection failed:",
            error.message
        );

    }

}

startServer();