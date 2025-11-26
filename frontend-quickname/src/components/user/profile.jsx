import React, { useState, useEffect } from "react";

const Profile = () => {
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    user_type: "",
  });

  // 🔥 Profile Auto Load (from DB)
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/profile/", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setForm({
          full_name: data.full_name,
          email: data.email,
          phone: data.phone,
          user_type: data.user_type,
        });
      });
  }, []);

  // 🔥 Update Values in frontend
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 Save Profile to Backend
  const handleSave = async () => {
    const response = await fetch("http://127.0.0.1:8000/api/profile/update/", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Profile Updated Successfully!");

      // ⭐ Update localStorage
      const saved = JSON.parse(localStorage.getItem("user"));
      saved.full_name = form.full_name;
      saved.phone = form.phone;
      localStorage.setItem("user", JSON.stringify(saved));

    } else {
      alert("Error updating profile");
    }
  };

  return (
    <div style={{ width: "350px", margin: "auto" }}>
      <h2>User Profile</h2>

      <input
        name="full_name"
        value={form.full_name}
        onChange={handleChange}
        placeholder="Full Name"
      /><br/><br/>

      <input
        name="email"
        value={form.email}
        disabled
      /><br/><br/>

      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone"
      /><br/><br/>

      <input
        name="user_type"
        value={form.user_type}
        disabled
      /><br/><br/>

      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default Profile;
