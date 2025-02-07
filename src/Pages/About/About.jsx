import React, { useEffect } from "react";
import "../About/about.css";
import Breadcrumb from "../../Components/Breadcrumbs/Breadcrumbs";
import { Card, Col, Container, Row } from "react-bootstrap";
import aboutImg from "../../Assets/images/about/aboutimg.png";
import icons1 from "../../Assets/images/icons/destination.png";
import icons2 from "../../Assets/images/icons/best-price.png";
import icons3 from "../../Assets/images/icons/quick.png";

const About = () => {
  useEffect(() => {
    document.title = "About us ";
    window.scroll(0, 0);
  }, []);
  return (
    <>
      <Breadcrumb title="About us" pagename="About us" />
      <section className="py-5">
        <Container>
          <Row>
            <Col md="8">
              <div className="about-content">
                <div className="about-image position-relative">
                  <img
                    src={aboutImg}
                    alt="about "
                    className="img-fluid rounded-5"
                  />
                  <div className="about-image-content position-absolute top-50 end-0 p-md-4 p-3 rounded-5 shadow-sm">
                    <h3 className="h2 fw-bold  text-white">
                      {" "}
                      HOW WE ARE BEST FOR TRAVEL !
                    </h3>
                  </div>
                </div>
              </div>
              <h2 className="h2 font-bold  pt-4 pb-2">
                HOW WE ARE BEST FOR TRAVEL !
              </h2>
              <p className="body-text mb-2">
                Founded in 2006, Weekendplans Tours & Travel Agency was born
                from a passion for exploration and a commitment to sharing the
                world's wonders with fellow travelers. Over the years, we've
                grown into a trusted agency, curating unforgettable experiences
                across 50+ destinations worldwide.
              </p>
              <p className="body-text mb-2">
                At Weekendplans Tours & Travel Agency, we believe that travel is
                more than just visiting new places; it's about immersing oneself
                in diverse cultures, savoring unique cuisines, and creating
                lasting memories.
              </p>
              <p className="body-text mb-2">
                From the initial consultation to your journey's end, our
                dedicated support team is available 24/7 to assist you.
              </p>
              <p className="body-text mb-2">
                Whether you're dreaming of a serene beach retreat, an
                adventurous safari, or a cultural city tour, Weekendplans Tours
                & Travel Agency is here to turn your travel dreams into reality.
                Contact us today to start planning your next journey.
              </p>
            </Col>
            <Col md="4">
              <Card className="border-0 shadow-sm rounded-3 mb-4">
                <Card.Body className="text-center">
                  <div className="d-flex justify-content-center align-item-search my-2">
                    <div className="rounded-circle bg-light shadow-sm bg-opacity-10 p-2 ">
                      <img src={icons1} alt="icon" className="img-fluid" />
                    </div>
                  </div>
                  <Card.Title className="fw-bold h5">
                    {" "}
                    50+ Destination{" "}
                  </Card.Title>
                  <p className="mb-2 body-text">
                    responsible travel experiences across Scandinavia, Finland,
                    Iceland, Greenland, the Arctic and etc...
                  </p>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm rounded-3 mb-4">
                <Card.Body className="text-center">
                  <div className="d-flex justify-content-center align-item-search my-2">
                    <div className="rounded-circle bg-light shadow-sm bg-opacity-10 p-2 ">
                      <img src={icons2} alt="icon" className="img-fluid" />
                    </div>
                  </div>
                  <Card.Title className="fw-bold h5">
                    {" "}
                    Best Price In The Industry{" "}
                  </Card.Title>
                  <p className="mb-2 body-text">
                    These discounts can include reduced rates on hotels,
                    flights, and vacation packages.
                  </p>
                </Card.Body>
              </Card>

              <Card className="border-0 shadow-sm rounded-3 mb-4">
                <Card.Body className="text-center">
                  <div className="d-flex justify-content-center align-item-search my-2">
                    <div className="rounded-circle bg-light shadow-sm bg-opacity-10 p-2 ">
                      <img src={icons3} alt="icon" className="img-fluid" />
                    </div>
                  </div>
                  <Card.Title className="fw-bold h5">
                    {" "}
                    Super Fast Booking{" "}
                  </Card.Title>
                  <p className="mb-2 body-text">
                    Tour bookings, consider using platforms like TripWorks, an
                    all-in-one booking system designed for tour operators to
                    streamline operations and boost revenue
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default About;
