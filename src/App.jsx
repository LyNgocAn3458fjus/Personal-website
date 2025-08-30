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

          <div className="col-lg-6 text-center" data-aos="fade-up-right">
            <img
              src="/profile2.png"
              alt="Profile"
              className="img-fluid rounded-circle"
              style={{
                maxWidth: "300px",
                backgroundColor: "white",
                padding: "15px",
              }}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 " data-aos="fade-up">
        <div className="container">
          <h3 className="fw-bold mb-3">About Me</h3>
          <div className="container d-flex flex-column flex-lg-row aligh-item-center">
            <div className="container col-lg-6 mb-4 mb-lg-0">
              <p>
                I’m An, a Full-stack developer who has recently graduated. I
                have a strong passion for software development and am always
                eager to learn and challenge myself. During my internship at a
                company, I gained valuable knowledge and skills — from team
                collaboration to optimizing product performance. Besides coding,
                I’m also passionate about UI/UX, as I believe that a great
                product should not only function well but also look beautiful
                and be user-friendly — simply because I love aesthetics. My goal
                is to become a well-rounded developer with the ability to lead
                and mentor the next generation of programmers.
              </p>
            </div>
            <div className="container col-lg-6 mb-4 mb-lg-0">
              <div className="row">
                <div className="col-12 col-sm-6 d-flex align-items-start gap-2">
                  <div>
                    <span className="fw-bold text-white">Full Name:</span>
                    <span className="text-secondary mx-2">Ly Ngoc An</span>
                  </div>
                </div>

                {/* Item */}
                <div className="col-12 col-sm-6 d-flex align-items-start gap-2">
                  <div>
                    <span className="fw-bold text-white">Age:</span>
                    <span className="text-secondary mx-2">29</span>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12 col-sm-6 d-flex align-items-start gap-2">
                  <div>
                    <span className="fw-bold text-white">Location:</span>
                    <span className="text-secondary mx-2">
                      Ho Chi Minh City
                    </span>
                  </div>
                </div>

                {/* Item */}
                <div className="col-12 col-sm-6 d-flex align-items-start gap-2">
                  <div>
                    <span className="fw-bold text-white">Favorite:</span>
                    <span className="text-secondary mx-2">
                      photographer, designer
                    </span>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12 col-sm-6 d-flex align-items-start gap-2">
                  <div>
                    <span className="fw-bold text-white">Study:</span>
                    <span className="text-secondary mx-2">Huflit</span>
                  </div>
                </div>

                {/* Item */}
                <div className="col-12 col-sm-6 d-flex align-items-start gap-2">
                  <div>
                    <span className="fw-bold text-white">State:</span>
                    <span className="text-secondary mx-2">Single</span>
                  </div>
                </div>
              </div>
            </div>
          </div> 
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-5" data-aos="fade-right">
        <div className="container">
          <h2 className="mb-4">Portfolio</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card">
                <img
                  src="/ecommer.jpg"
                  className="card-img-top"
                  alt="e-commerce"
                  style={{
                    width: "auto",
                    height: "300px",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title">E-commerce Website</h5>
                  <p className="card-text">React, Node.js, MySQL</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <img
                  src="/blog.jpg"
                  className="card-img-top"
                  alt="blog"
                  style={{
                    height: "300px",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title">Blog Website</h5>
                  <p className="card-text">HTML, CSS, JavaScript</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <img
                  src="/TODO.jpg"
                  className="card-img-top"
                  alt="todo"
                  style={{
                    height: "300px",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title">Todo App</h5>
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

      <section id="experience" className="py-5" data-aos="fade-right">
        <div className="container d-flex flex-column flex-lg-row align-items-center">
          {/*sắp xếp 2 thành phần trên cùng hàng theo flexbox */}
          <div className="container">
            <h2 className="mb-4">Experience</h2>
            <ul className="list-group">
              <li className="list-group-item">
                <strong>Frontend Developer</strong> - HoaSonInforTech (8/2024 -
                12/2025)
              </li>
            </ul>
          </div>
          <div className="container">
            <img
              src="/coding.jpg"
              alt="Profile"
              className="img-fluid"
              style={{
                maxWidth: "400px",
                marginLeft: "200px",
              }}
            />
          </div>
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
      <section id="contact" className="py-5" data-aos="fade-right">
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
