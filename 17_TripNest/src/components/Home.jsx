
import React from "react";
import Carousel from "react-bootstrap/Carousel";

const Home = () => {
  return (
    <>
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0ZAA0gEOKUGXfHzcELecuY0xX0f0sLhSF-qomH0IEsg&s"
            alt="First slide"
            style={{ height: "600px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>First slide label</h3>
            <p>Explore beautiful mountains.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Second slide"
            style={{ height: "600px", objectFit: "cover" }}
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
