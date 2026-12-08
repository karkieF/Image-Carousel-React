# Ex05 Image Carousel
## Date:08/12/26

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
app.jsx
```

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



```
app.css
```
.carousel-container {
  text-align: center;
  margin: 50px auto;
  padding: 30px;
  width: 650px;
  background-color: #f2f2f2;
  border-radius: 15px;
}

.carousel-container h1 {
  color: #222;
  margin-bottom: 25px;
}

.carousel-image {
  width: 600px;
  height: 300px;
  object-fit: cover;
  border-radius: 10px;
}

.buttons {
  margin-top: 20px;
}

.buttons button {
  padding: 12px 25px;
  margin: 10px;
  font-size: 18px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.buttons button:hover {
  background-color: #0056b3;
}

.carousel-container p {
  font-size: 16px;
  color: #333;
}

@media (max-width: 700px) {
  .carousel-container {
    width: 90%;
    padding: 15px;
    box-sizing: border-box;
  }

  .carousel-image {
    width: 100%;
    height: auto;
    aspect-ratio: 2 / 1;
  }
}
```
main.jsx
```

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```


## OUTPUT
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.