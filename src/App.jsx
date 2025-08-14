import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { ReactTyped as Typed } from "react-typed";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // thời gian animation (ms)
      once: true, // chỉ chạy một lần khi cuộn
    });
    AOS.refresh();
  }, []);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand text-white fw-bold" href="#home">
            AN
          </a>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link text-white" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#portfolio">
                Portfolio
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#skills">
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#experience">
                Experience
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#blog">
                Blog
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-5" data-aos="fade-up">
        <div className="container d-flex flex-column flex-lg-row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0" style={{ fontSize: "24px" }}>
            <h2 className="fw-bold">I'm An</h2>
            <h4 className="text-primary fw-bold">FULL-STACK DEVELOPER</h4>
            <Typed
              strings={[
                "Welcome to my personal website! I have a feeling today is going to be amazing.",
              ]}
              typeSpeed={40} //tóc dỗ rõ
              showCursor={true} // ẩn nhấp nháy
              loop={true} // không lập lại
              smartBackspace={false} // Tắt tính năng xóa thông minh (tránh xóa chữ)
              contentType="html" // Cho phép dùng HTML xuống dòng
            />
          </div>
          {/* <div className="flex-grow-1 text-center text-lg-start">
            <h2 className="fw-bold">I'm An</h2>
            <h4 className="text-primary fw-bold">FULL-STACK DEVELOPER</h4>
            <p className="lead">
              Welcome to my personal website! I have a feeling today is going to
              be amazing.
            </p>
          </div> */}
          <div className="col-lg-6 text-center" data-aos="fade-up-right">
            <img
              src="/profile2.png"
              alt="Profile"
              className="img-fluid rounded-circle"
              style={{ maxWidth: "250px" }}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-parallax" data-aos="fade-up">
        <div className="container">
          <h3 className="fw-bold mb-3">About Me</h3>
          <p>
            I’m An, a Full-stack developer who has recently graduated. I have a
            strong passion for software development and am always eager to learn
            and challenge myself. During my internship at a company, I gained
            valuable knowledge and skills — from team collaboration to
            optimizing product performance. Besides coding, I’m also passionate
            about UI/UX, as I believe that a great product should not only
            function well but also look beautiful and be user-friendly — simply
            because I love aesthetics. My goal is to become a well-rounded
            developer with the ability to lead and mentor the next generation of
            programmers.
          </p>

          <h4 className="mt-4">Technical Skills</h4>
          <p>Photography</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-dark" style={{ width: "95%" }}>
              95%
            </div>
          </div>

          <p>Web Design</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-dark" style={{ width: "85%" }}>
              85%
            </div>
          </div>

          <p>Photoshop</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-dark" style={{ width: "80%" }}>
              80%
            </div>
          </div>

          <button className="btn btn-dark mt-3">
            <i className="bi bi-download"></i> Download Resume
          </button>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-5 bg-light" data-aos="fade-right">
        <div className="container">
          <h2 className="mb-4">Portfolio</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card">
                <img
                  src="/project1.jpg"
                  className="card-img-top"
                  alt="Project 1"
                />
                <div className="card-body">
                  <h5 className="card-title">E-commerce Website</h5>
                  <p className="card-text">React, Node.js, MongoDB</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <img
                  src="/project2.jpg"
                  className="card-img-top"
                  alt="Project 2"
                />
                <div className="card-body">
                  <h5 className="card-title">Portfolio Website</h5>
                  <p className="card-text">HTML, CSS, JavaScript</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <img
                  src="/project3.jpg"
                  className="card-img-top"
                  alt="Project 3"
                />
                <div className="card-body">
                  <h5 className="card-title">Task Management App</h5>
                  <p className="card-text">React, Firebase</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-5 container" data-aos="fade-left">
        <h2 className="mb-4">Skills</h2>
        <div className="mb-3">
          <label>JavaScript</label>
          <div className="progress">
            <div className="progress-bar bg-warning" style={{ width: "90%" }}>
              90%
            </div>
          </div>
        </div>
        <div className="mb-3">
          <label>React</label>
          <div className="progress">
            <div className="progress-bar bg-info" style={{ width: "85%" }}>
              85%
            </div>
          </div>
        </div>
        <div className="mb-3">
          <label>Node.js</label>
          <div className="progress">
            <div className="progress-bar bg-success" style={{ width: "80%" }}>
              80%
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-5 bg-light" data-aos="fade-right">
        <div className="container">
          <h2 className="mb-4">Experience</h2>
          <ul className="list-group">
            <li className="list-group-item">
              <strong>Full-stack Developer</strong> - ABC Company (2022 -
              Present)
            </li>
            <li className="list-group-item">
              <strong>Frontend Developer</strong> - XYZ Agency (2020 - 2022)
            </li>
          </ul>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-5 container" data-aos="fade-left">
        <h2 className="mb-4">Blog</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Optimizing React Performance</h5>
                <p className="card-text">
                  Tips and tricks to make your React apps faster...
                </p>
                <a href="#" className="btn btn-warning">
                  Read More
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Understanding Node.js Event Loop</h5>
                <p className="card-text">
                  Deep dive into how Node.js handles async operations...
                </p>
                <a href="#" className="btn btn-warning">
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 bg-light" data-aos="fade-right">
        <div className="container">
          <h2 className="mb-4">Contact</h2>
          <form>
            <div className="mb-3">
              <label>Name</label>
              <input type="text" className="form-control" />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input type="email" className="form-control" />
            </div>
            <div className="mb-3">
              <label>Message</label>
              <textarea className="form-control" rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-success">
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default App;
