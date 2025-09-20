import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px", color: "#006400" }}>🗺️ Pakistan Map Project</h1>

      <img
        src="/pakistan-map.jpg"
        alt="Pakistan Map"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "10px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🌟 About Pakistan</h2>
        <p style={{ fontSize: "18px" }}>
          Pakistan is a beautiful country located in South Asia, known for its 
          rich culture, historical landmarks, and diverse geography. From the 
          mountains of Gilgit-Baltistan to the deserts of Sindh, every region 
          tells a unique story.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>📍 Provinces of Pakistan</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Punjab</li>
          <li>Sindh</li>
          <li>Khyber Pakhtunkhwa</li>
          <li>Balochistan</li>
          <li>Gilgit-Baltistan</li>
          <li>Azad Jammu & Kashmir</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
