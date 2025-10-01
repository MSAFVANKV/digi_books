import React from "react";

// type Props = {};

import "./parallax.css";

const ParallaxTester = () => {
  return (
    <div>
      <div className="parallax-bg">
        {/* <div className="parallax-bg-overlay"></div> */}
        <div className="parallax-content">
          <h1>Dynamic Parallax Effect</h1>
          <p>Scroll down to See the Magin Happen</p>
        </div>
      </div>
      {/* 2 */}

      {/* 3 */}
      <div className="content-section light">
        <h2>A Simple Parallax</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Perferendis,
          numquam /
        </p>
      </div>
      <div className="parallax-layer"></div>
      {/* 4 */}
    </div>
  );
};

export default ParallaxTester;
