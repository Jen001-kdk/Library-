import React from "react";
import "./AboutUsPage.css";

const AboutUsPage: React.FC = () => {
  return (
    <div className="about-background">
      <div className="about-container">
        <h1>About City Central Library</h1>

        <div className="section">
          <div className="section-text-container">
            <h2>📖 Who We Are</h2>
            <p>
              Established in 1995, City Central Library has grown to become one of
              the most resourceful learning hubs in the city. Our library is home
              to thousands of books, journals, and digital resources. We aim to
              provide access to knowledge for students, professionals, and book
              enthusiasts alike.
            </p>
            <p>
              We are not just a library — we are a community of learners,
              innovators, and dreamers. Our team is dedicated to fostering
              education, creativity, and curiosity in every visitor.
            </p>
          </div>
          <div className="section-image">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80"
              alt="Library interior"
            />
          </div>
        </div>

        <div className="section reverse">
          <div className="section-image">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80"
              alt="People reading books"
            />
          </div>
          <div className="section-text-container">
            <h2>🎯 Our Mission</h2>
            <p>
              Our mission is to make knowledge accessible to everyone. We believe
              in empowering people through education and providing a welcoming
              space for research, study, and collaboration.
            </p>
            <p>
              From book clubs to digital workshops, our library strives to create
              opportunities for continuous learning, personal growth, and
              community engagement.
            </p>
          </div>
        </div>

        <div className="section">
          <div className="section-text-container">
            <h2>🌟 Why Choose Us</h2>
            <ul>
              <li>Wide collection of books and digital resources</li>
              <li>Comfortable reading and study spaces</li>
              <li>Online access to e-books and journals</li>
              <li>Community events and workshops</li>
              <li>Friendly and knowledgeable staff</li>
            </ul>
          </div>
          <div className="section-image">
            <img
              src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
              alt="Library books"
            />
          </div>
        </div>

        <p className="closing">
          At City Central Library, every book opens a door to a new world. Join
          us and be part of a growing community of learners, dreamers, and
          achievers. Explore, discover, and grow with us!
        </p>
      </div>
    </div>
  );
};

export default AboutUsPage;
