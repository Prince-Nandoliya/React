import React from "react";
import Carousel from "react-bootstrap/Carousel";

const Home = () => {
  return (
    <>
      <Carousel>
        <Carousel.Item style={{ height: "95vh" }}>
          <video
            autoPlay
            muted
            loop
            src="https://www.pexels.com/download/video/5735794/"
            style={{ objectFit: "cover", height: "100%", width: "100%" }}
          ></video>

          <Carousel.Caption>
            <h3>First slide label</h3>
            <p>Explore beautiful mountains.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item style={{ heightL: "95vh" }}>
          <img
            src="https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg"
            alt="Second slide"
            style={{ height: "100%", objectFit: "cover", width: "100%" }}
          />
          <Carousel.Caption>
            <h3>Second slide label</h3>
            <p>Discover amazing destinations.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
            alt="Third slide"
            style={{ height: "600px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Third slide label</h3>
            <p>Enjoy your next adventure.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </>
  );
};

export default Home;
