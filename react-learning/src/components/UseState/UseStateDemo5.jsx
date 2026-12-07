import React, { useState } from "react";

const UseStateDemo5 = () => {
  const [like, setLike] = useState(false);

  const boxStyle = {
    margin: "10px auto",
    width: "380px",
    height: "480px",
    backgroundColor: "beige",
    border: "2px solid black",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "column",
  };

  const imgStyle = {
    height: "350px",
    // paddingLeft:"45px",
    border: "1px solid white",
    marginBottom: "5px",
  };

  const parent = {
    display: "flex",
    height: "50px",
    backgroundColor: "white",
    border: "2px solid black",
    width: "260px",
  };

  const componentStyle = {
    width: "33.33%",
    backgroundColor: "white",
    height: "100%",
    border: "1px solid black",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const data = [
    {
      name: "Comet Shoes",
      src: "https://www.wearcomet.com/cdn/shop/files/Artboard_1_4_-min.jpg?v=1740995208",
      caption: "This is a good shoe from meteors",
    },
    {
      name: "Nike Shoes",
      src: "https://images-static.nykaa.com/fashion-images/pub/media/nike-images/Mens_Images/MB_P1A.png?tr=w-512",
      caption: "This is a special edition shoes made for astronauts on reels",
    },
  ];

  return (
    <div style={{display:"flex"}}>
      {data.map((d) => {
        return (
        <div style={boxStyle}>
          <h5 style={{ color: "brown", textAlign: "center" }}>{d.name}</h5>
          <img src={d.src} style={imgStyle} />
          <div style={parent}>
            <div style={componentStyle} onClick={() => setLike(!like)}>
              <img
                style={{ height: "35px" }}
                src={
                  like
                    ? "https://cdn-icons-png.flaticon.com/128/9484/9484251.png"
                    : "https://cdn-icons-png.flaticon.com/128/1077/1077035.png"
                }
              ></img>
            </div>
            <button style={componentStyle}></button>
            <button style={componentStyle}></button>
          </div>
        </div>)
      })}
    </div>
  );
};

export default UseStateDemo5;
