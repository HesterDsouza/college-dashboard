import { useState } from "react";
import { useAuth } from "../../context/useAuth.js";
import Sidebar from "../../components/sidebar/Sidebar.jsx";
import "./collegeProfile.css";

const CollegeProfile = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [college, setCollege] = useState({
    name: "ABC Engineering College",
    address: "123 College Road, Pune",
    contact: "123-456-7890",
    email: "info@abc.edu",
    website: "www.abc.edu",
    about: "ABC Engineering College was established in 1995...",
    departments: ["Computer Science", "Mechanical", "Civil", "Electronics"],
    faculty: 40,
    students: 250,
    facilities: ["Hostel", "Library", "Labs", "Sports Complex"],
  });

  const handleChange = (e) => {
    setCollege({ ...college, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Profile updated successfully!");
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="main-content">
        <h2 className="profile-title">College Profile</h2>

        <div className="profile-box">
          <label>College Name</label>
          {isAdmin ? (
            <input
              name="name"
              value={college.name}
              onChange={handleChange}
              className="profile-input"
            />
          ) : (
            <p className="profile-text">{college.name}</p>
          )}

          <label>Address</label>
          {isAdmin ? (
            <input
              name="address"
              value={college.address}
              onChange={handleChange}
              className="profile-input"
            />
          ) : (
            <p className="profile-text">{college.address}</p>
          )}

          <label>Contact</label>
          {isAdmin ? (
            <input
              name="contact"
              value={college.contact}
              onChange={handleChange}
              className="profile-input"
            />
          ) : (
            <p className="profile-text">{college.contact}</p>
          )}

          <label>Email</label>
          {isAdmin ? (
            <input
              name="email"
              value={college.email}
              onChange={handleChange}
              className="profile-input"
            />
          ) : (
            <p className="profile-text">{college.email}</p>
          )}

          <label>Website</label>
          {isAdmin ? (
            <input
              name="website"
              value={college.website}
              onChange={handleChange}
              className="profile-input"
            />
          ) : (
            <p className="profile-text">{college.website}</p>
          )}

          <label>About</label>
          {isAdmin ? (
            <textarea
              name="about"
              value={college.about}
              onChange={handleChange}
              className="profile-textarea"
            />
          ) : (
            <p className="profile-text">{college.about}</p>
          )}

          <div className="stats-section">
            <p>👩‍🏫 Faculty: {college.faculty}</p>
            <p>📘 Students: {college.students}</p>
            <p>🏫 Departments: {college.departments.length}</p>
          </div>

          <div className="facilities-section">
            <h4>Facilities:</h4>
            <ul>
              {college.facilities.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          {isAdmin && (
            <button onClick={handleSave} className="save-btn">
              Save
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

export default CollegeProfile;