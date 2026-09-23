import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Search from "./components/Search";
import Features from "./components/Features";
import Statistics from "./components/Statistics";
import HowItWorks from "./components/HowItWorks";
import Companies from "./components/Companies";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import Login from "./pages/Login";
import StudentProfile from "./pages/StudentProfile";
import FindJobs from "./pages/FindJobs";
import RecommendedJobs from "./pages/RecommendedJobs";
import Applications from "./pages/Applications";
import SavedJobs from "./pages/SavedJobs";
import Settings from "./pages/Settings";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import PostJob from "./pages/PostJob";
import ManageJobs from "./pages/ManageJobs";
import Applicants from "./pages/Applicants";
import Shortlisted from "./pages/Shortlisted";
import RecruiterSettings from "./pages/RecruiterSettings";

import "./App.css";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Search />
            <Features />
            <Statistics />
            <HowItWorks />
            <Companies />
            <Testimonials />
            <Newsletter />
            <Footer />
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Home Page */}
                <Route path="/" element={<Home />} />

                {/* Login Page */}
                <Route path="/login" element={<Login />} />

                {/* Register Page */}
                <Route path="/register" element={<Register />} />

                {/* Student Dashboard */}
                <Route
                    path="/student-dashboard"
                    element={<StudentDashboard />}
                    />
                    <Route
    path="/student-profile"
    element={<StudentProfile />}
/>
<Route path="/find-jobs" element={<FindJobs />} />
<Route
    path="/recommended-jobs"
    element={<RecommendedJobs />}
/>
<Route
    path="/applications"
    element={<Applications />}
/>
<Route
    path="/saved-jobs"
    element={<SavedJobs />}
/>
<Route
    path="/settings"
    element={<Settings />}
/><Route
    path="/recruiter-dashboard"
    element={<RecruiterDashboard />}
/>
<Route
    path="/post-job"
    element={<PostJob />}
/>
<Route
    path="/manage-jobs"
    element={<ManageJobs />}
/>
<Route
    path="/applicants"
    element={<Applicants />}
/>
<Route
    path="/shortlisted"
    element={<Shortlisted />}
/>
<Route
    path="/recruiter-settings"
    element={<RecruiterSettings />}
/>

            </Routes>
        </BrowserRouter>
    );
}

export default App;