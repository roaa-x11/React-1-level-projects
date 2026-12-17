import roaa from "./assets/roaa.jpg";
import avatar from "./assets/avatar.jpg";
import sphere2 from "./assets/sphere2.jpg";
import sphere3 from "./assets/sphere3.jpg";
import sphere4 from "./assets/sphere4.jpg";
import sphere5 from "./assets/sphere5.jpg";
import sphere6 from "./assets/sphere6.jpg";
import sphere7 from "./assets/sphere7.jpg";
import sphere8 from "./assets/sphere8.jpg";

import author from "./assets/author.jpg";

import Footer from "./Footer.jsx";
function FirstTask() {
  return (
    <div className="container">
      <div className="top-container">
        <div className="avatar-container">
          <img src={avatar} alt="avatar" className="avatar" />
          <p>Sphere</p>
        </div>

        <div className="links-container">
          <a href="#" className="link-top-container">
            Info
          </a>

          <a href="#" type="button" className="button-top-container">
            Download
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>

      <div className="middle-container">
        <p className="text">Courtesy of One Page Love</p>

        <h1 className="title">
          A minimal portfolio template to showcase your work in one page.
        </h1>

        <div className="cards-container">
          <div className="cards">
            <img src={roaa} alt="sphere1" className="card-img" />
          </div>

          <div className="links">
            <a href="#" className="link-prev">
              Prev
            </a>
            <a href="#" className="link-next">
              Next
            </a>
          </div>
        </div>

        <div className="about-project">
          <p className="title-one">Project one with slider</p>
          <p className="text-one">
            Explores the boundaries{" "}
            <span className="unique">between light</span>, texture, and motion
            through a single, meticulously crafted 3D sphere. Designed in Cinema
            4D and rendered with Octane, the sphere serves as both a study in
            photorealism and a playground for expression.
          </p>

          <div>
            <p className="quote">
              This could be a behind-the-scenes aside about the design process
              or event a customer testimonial.
            </p>
          </div>

          <a href="#" className="button-project">
            Link
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="cards-container">
          <div className="cards">
            <img src={sphere4} alt="sphere5" className="card-img" />
          </div>

          <div className="links">
            <a href="#" className="link-prev">
              Prev
            </a>
            <a href="#" className="link-next">
              Next
            </a>
          </div>
        </div>

        <div className="about-project">
          <p className="title-one">Project two with slider</p>
          <p className="text-one">
            Explores the boundaries{" "}
            <span className="unique">between light</span>, texture, and motion
            through a single, meticulously crafted 3D sphere. Designed in Cinema
            4D and rendered with Octane, the sphere serves as both a study in
            photorealism and a playground for expression.
          </p>

          <div>
            <p className="quote">
              This could be a behind-the-scenes aside about the design process
              or event a customer testimonial.
            </p>
          </div>

          <a href="#" className="button-project">
            Link
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <img src={sphere7} alt="sphere7" className="image" />

        <div className="about-project">
          <p className="title-one" id="space">
            Project three with slider
          </p>
          <p className="text-one">
            Explores the boundaries{" "}
            <span className="unique">between light</span>, texture, and motion
            through a single, meticulously crafted 3D sphere. Designed in Cinema
            4D and rendered with Octane, the sphere serves as both a study in
            photorealism and a playground for expression.
          </p>
          <div>
            <p className="quote">
              This could be a behind-the-scenes aside about the design process
              or event a customer testimonial.
            </p>
          </div>

          <a href="#" className="button-project">
            Link
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <img src={sphere8} alt="sphere8" className="image" />

        <div className="about-project">
          <p className="title-one" id="space">
            Project four with slider
          </p>
          <p className="text-one">
            Explores the boundaries{" "}
            <span className="unique">between light</span>, texture, and motion
            through a single, meticulously crafted 3D sphere. Designed in Cinema
            4D and rendered with Octane, the sphere serves as both a study in
            photorealism and a playground for expression.
          </p>

          <div>
            <p className="quote">
              This could be a behind-the-scenes aside about the design process
              or event a customer testimonial.
            </p>
          </div>

          <a href="#" className="button-project">
            Link
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="contact-section">
          <div className="author-image">
            <img src={author} alt="author" />
          </div>

          <div className="about-author">
            <p className="author-text">
              'Sphere' is licensed under CC BY 3.0 — free for personal and
              commercial use, as long as the footer link to One Page Love
              remains. Remove the credit with a Sphere Pro upgrade.
            </p>

            <div className="contact-links">
              <a href="#">
                <i className="fa-solid fa-arrow-right"></i>Upgrade
              </a>
              <a href="#">
                <i className="fa-solid fa-arrow-right"></i>Download
              </a>
              <a href="#">
                <i className="fa-solid fa-arrow-right"></i>LinkedIn
              </a>
              <a href="#">
                <i className="fa-solid fa-arrow-right"></i>Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstTask;
