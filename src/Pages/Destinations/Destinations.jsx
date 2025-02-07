import React, { useEffect } from "react";
import Breadcrumbs from "../../Components/Breadcrumbs/Breadcrumbs";
import { Col, Container, Row } from "react-bootstrap";
import { destinationsData } from "../../Uitils/data";
import Cards from "../../Components/Cards/Cards";

const Destinations = () => {
  useEffect(() => {
    document.title = " Destinations  ";
    window.scroll(0, 0);
  }, []);
  return (
    <>
      <Breadcrumbs title="Destinations" pagename="Destinations" />

      <section className="py-5">
        <Container>
          <Row>
            {destinationsData.map((destination, inx) => {
              return (
                <Col md="3" sm="6" key={inx} className="pb-4">
                  <Cards destination={destination} key={inx} />
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Destinations;
