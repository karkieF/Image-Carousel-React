
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // List of images
  const images = [
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1016/600/300",
    "https://picsum.photos/id/1018/600/300",
    "https://picsum.photos/id/1020/600/300"
  ];

  // State to store current image index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to display next image
  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  // Function to display previous image
  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  // Automatic image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        (prevIndex + 1) % images.length
      );
    }, 3000);

    // Clear interval when component is removed
    return () => clearInterval(interval);

  }, [images.length]);

  return (
    <div className="carousel-container">

      <h1>Image Carousel</h1>

      <img
        src={images[currentIndex]}
        alt="Carousel"
        className="carousel-image"
      />

      <div className="buttons">
        <button onClick={prevImage}>Previous</button>

        <button onClick={nextImage}>Next</button>
      </div>

      <p>
        Image {currentIndex + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;
