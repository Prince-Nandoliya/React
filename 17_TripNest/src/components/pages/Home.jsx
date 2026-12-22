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

        <Carousel.Item style={{ height: "95vh" }}>
          <img
            src="https://c4.wallpaperflare.com/wallpaper/889/530/404/water-landscape-sky-travel-wallpaper-preview.jpg"
            alt="Second slide"
            style={{ height: "100%", objectFit: "cover", width: "100%" }}
          />
          <Carousel.Caption>
            <h3>Second slide label</h3>
            <p>Discover amazing destinations.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item style={{ height: "95vh" }}>
          <img
            className="d-block w-100 rotate-img"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEA-lo8eRIR0-DADSx8uJZk-heTX9Gh4b8aJBR64Z8A5zSAJBpDlUvj7Y&s=10"
            alt="Third slide"
            style={{ height: "100%", objectFit: "cover", width: "100%" }}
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
