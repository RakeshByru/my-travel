import React from "react";
import { Carousel } from "react-bootstrap";
import sliderImg from "../../Assets/images/slider/01.jpg";
import sliderImg1 from "../../Assets/images/slider/2.png";
import sliderImg2 from "../../Assets/images/slider/3.png";
import sliderImg3 from "../../Assets/images/slider/1.png";
import "../Banner/banner.css";

const Banner = () => {
  return (
    <>
      <section className="slider">
        <Carousel varitain="dark">
          <Carousel.Item>
            <img
              src={sliderImg}
              className="d-block w-100"
              alt="First slide"
            />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  GO WHERE YOU FEEL <span>MOST ALIVE</span>
                </h5>
                <p className="sub_text">
                  Travel is the only thing you buy that makes you richer!
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              src={sliderImg1}
              className="d-block w-100"
              alt="Sceond slide"
            />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                LIFE IS SHORT &<span>THE WORLD IS WIDE</span>
                </h5>
                <p className="sub_text">
                Sun, Sand, Sea, and endless memories waiting for you!!!
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img src={sliderImg2} className="d-block w-100" alt="Thrid slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  FAMOUS <span>FOOD ITEMS</span>
                </h5>
                <p className="sub_text">
                Good food + Great journey = The perfect travel experience!
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img src={sliderImg3} className="d-block w-100" alt="Thrid slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                THE BEST VIEW COMES AFTER  <span>THE HARDEST CLIMB</span>
                </h5>
                <p className="sub_text">
                Traveling it leaves you speechless, then turns you into a storyteller
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>




        </Carousel>
      </section>
    </>
  );
};

export default Banner;
