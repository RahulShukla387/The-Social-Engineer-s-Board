





import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Box, Typography } from "@mui/material";

function Highlight() {
  const keywords = [
    "Confidence",
    "Leadership",
    "Responsibility",
    "Innovation",
    "Teamwork",
    "Growth",
    "Empathy",
    "Excellence",
    "Service",
    "Change",
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        // background: "linear-gradient(120deg, #f3f1edff 0%, #f3eeedff 100%)", // attractive bg
        // py: 5,
      }}
    >
      {/* Gradient Title */}
      <Typography
        variant="h2"
        align="center"
        sx={{
          fontWeight: 900,
          lineHeight: 1.05,
          fontSize: { xs: "2.2rem", sm: "3rem", md: "4rem" },
          background: "linear-gradient(90deg, #59AD59, #6417E1 80%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.5px",
          mb: 3,
          mt: { xs: 3, sm: 0 }
        }}
      >
        Grooming personalities <br />
      </Typography>

      {/* Centered Single-Word Swiper */}
      <Box
        sx={{
          maxWidth: 360,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          // mb: 6,
        }}
      >
        <Swiper
          modules={[Autoplay]}
          speed={1000}
          spaceBetween={12}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 1600, disableOnInteraction: false }}
          // speed={1500}
          style={{ width: "100%" }}
        >
          {keywords.map((word, index) => (
            <SwiperSlide key={index}>
              <Typography
                variant="h4"
                align="center"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", sm: "2rem" },
                  color: "#5F6368",
                  py: 2,
                  letterSpacing: ".5px",
                  textShadow: "1px 1px 8px rgba(100,23,225,0.13)",
                }}
              >
                {word}
              </Typography>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      {/* Prominent Images Carousel */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          mt: 0,
          minHeight: { xs: 240, sm: 260, md: 320 },
        }}
      >
        <Swiper
         speed={1000}
          className="image-swiper"
          modules={[Autoplay]}
          autoplay={{ delay: 2200, disableOnInteraction: false }}
          loop={true}
          slidesPerView={2}
          spaceBetween={24}
          breakpoints={{
            600: { slidesPerView: 2 },
            900: { slidesPerView: 3 }
          }}
        >
          {/* Repeat for each image */}
          {[
            "/images/seb bg1.jpg",
            "/images/mmmutLogo.jpeg",
            "/images/seblogo-removebg-preview.png",
            "/images/TechnicalSubcouncil.jpeg",
          ].map((src, idx) => (
            <SwiperSlide key={src}>
              <Box
                sx={{
                  ml: 15,
                  width: { xs: 110, sm: 140, md: 170, lg: 210 },
                  height: { xs: 110, sm: 140, md: 170, lg: 210 },
                  borderRadius: "50%",
                  border: "3px solid #6417E1",
                  boxShadow: "0px 4px 20px 1px rgba(100,23,225,0.07)",
                  overflow: "hidden",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "box-shadow 0.25s, transform 0.25s",
                  "&:hover": {
                    boxShadow: "0px 6px 30px 2px rgba(100,23,225,0.21)",
                    transform: "scale(1.01)"
                  }
                }}
              >
                <img
                  src={src.replace(/\\/g, "/")}
                  alt={`Highlight ${idx + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}

export default Highlight;
