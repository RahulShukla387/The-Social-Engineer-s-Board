


import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Box, Typography } from "@mui/material";

function Events() {
  const images = [
    "/images/indn3.png",
    "/images/Drishyaa5.png",
    "/images/glimpse1.png",
    "/images/dhishani4.JPG",
    "/images/dhishani3.JPG",
    "/images/indn2.png",
    "/images/indn1.png"
  ];

  return (
    <>
      <Typography
        variant="h2"
        align="center"
        sx={{
          fontWeight: 800,
          lineHeight: 1.05,
          fontSize: { xs: "2rem", sm: "3rem", md: "3.5rem" },
          background: "linear-gradient(90deg,rgba(89, 173, 89, 1),rgba(100, 23, 225, 1))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.5px",
          mb: 5
        }}
      >
        Some Glimpses <br />
      </Typography>
      <Box
        sx={{
          width: "100vw",
          display: "flex",
          justifyContent: "center"
        }}
      >
        <Box
          sx={{
            width: { xs: "90vw", md: "70vw" }
          }}
        >
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            loop
            speed={2000}
            spaceBetween={20}
            centeredSlides={true}
            slidesPerView={2}
            breakpoints={{
              1024: { slidesPerView: 3 }
            }}
            style={{ width: "100%", paddingTop: 10, paddingBottom: 10 }}
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    m: "auto",
                    width: { xs: 150, sm: 200, md: 260 },
                    height: { xs: 100, sm: 140, md: 180 },
                    borderRadius: "1rem",
                    overflow: "hidden",
                    border: "2px solid #3b82f6",
                    boxShadow: 3,
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img
                    src={img}
                    alt="Highlights"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Box>
    </>
  );
}

export default Events;
