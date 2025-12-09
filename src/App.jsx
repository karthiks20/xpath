import "./App.css";
import bodyImage from "./images/body-image.jpg";
import xPathImg from "./images/xpath.jpg";
import devLogo from "./images/dev logo.png";
import chatGpt from "./images/Chatgpt.png";
import "./Header.css";
import { useState } from "react";
import { Events } from "./components/Events";
function App() {
  const [states, setStates] = useState(false);
  return (
    <>
      <div className="Header">
        <div className="company-logo">
          <img src={xPathImg} alt="" className="image" />
          <p>Xpath</p>
        </div>
        <div
          className="company-about"
          onClick={() => {
            setStates(true);
          }}
        >
          Home
        </div>
        <div className="services-about">Services</div>
        <div className="About">About</div>
        <div className="Contacts">Contacts</div>
      </div>
      {states && <Events />}

      <div className="body-content">
        <div className="top-of-body">
          <div className="test">
            <img src={devLogo} alt="" className="dev-logo" />
            <img src={chatGpt} alt="" className="mobile-logo" />
          </div>
        </div>

        <div className="contents">Transforming Ideas Into Digital Reality</div>
        <div className="theme">
          We craft innovative software solutions and stunning mobile apps that
          drive your business forward in the digital age
        </div>
        <div className="get-started">
          <div className="gets">Get Started</div>
          <div className="learn-more">Learn More</div>
        </div>
        <div className="working-image">
          <img src={bodyImage} alt="" className="body-image" />
        </div>
        <div className="our-services">Our Services</div>
        <div className="services-provided">
          <div className="Web-Dev">
            Web Development
            <hr style={{ color: "cornsilk" }} />
            <p className="Web-Dev-Abouts">
              We use modern technologies and frameworks to build applications
              for your business needs.
            </p>
          </div>

          <div className="mobile-app">
            Mobile App Development
            <hr style={{ color: "cornsilk" }} />
            <p className="mobile-app-abouts">
              We build fast and reliable mobile apps using React Native for both
              Android and iOS.
            </p>
          </div>
        </div>
        <div className="last-body">
          <div className="first-col">
            <div className="footer-logo">
              <img src={devLogo} alt="" className="image-last-body" />
              <p
                style={{ color: "white", fontWeight: "bold", fontSize: "20px" }}
              >
                Xpath
              </p>
            </div>
            <div className="footer-theme">
              Building tomorrow's digital solutions today. Your trusted partner
              in software and mobile app development.
            </div>
          </div>

          <div className="second-col">
            <p style={{ color: "white", fontWeight: "bold", fontSize: "20px" }}>
              Services
            </p>

            <p className="second-col-services">Web Development</p>

            <p className="second-col-services">Mobile App Development</p>
          </div>
          <div className="third-col">
            <p style={{ color: "white", fontWeight: "bold", fontSize: "20px" }}>
              Company
            </p>

            <p>About us</p>
            <p>Careers</p>
            <p>Our Team</p>
            <p>Careers</p>
          </div>

          <div className="fourth-col">
            <p
              style={{
                color: "white",
                fontWeight: "bold",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              Contact
            </p>
            <div className="emails">
              <span className="material-icons">email</span>
              karthikswaminathan80@gmail.com
            </div>
            <div className="call">
              <span className="material-icons">call</span>+91 7708462375
            </div>
            <div className="location">
              <span className="material-icons">location_on</span>
              Mayiladuthurai, IN{" "}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
