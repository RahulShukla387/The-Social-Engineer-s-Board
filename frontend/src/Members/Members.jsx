
import React from 'react';
import { Card, CardContent, CardMedia, Typography, Grid, Box } from "@mui/material";

const members = [
  {
    name: "Prince Yadav",
    Year: "Final Year",
    Branch: "ECED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Aditya Kumar Saroj",
    Year: "Pre Final Year",
    Branch: "MED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Amit Kanojiya",
    Year: "Pre Final Year",
    Branch: "EED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Ankita Agrahari",
    Year: "Pre Final Year",
    Branch: "CSED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Anshika Chaudhary",
    Year: "Pre Final Year",
    Branch: "CED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Divyansh Singh",
    Year: "Pre Final Year",
    Branch: "CED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Harshit Jaiswal",
    Year: "Pre Final Year",
    Branch: "CED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Kartikey Yadav",
    Year: "Pre Final Year",
    Branch: "EED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Mayank Agarwal",
    Year: "Pre Final Year",
    Branch: "EED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Mridul Goel",
    Year: "Pre Final Year",
    Branch: "CED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Rahul Singh",
    Year: "Pre Final Year",
    Branch: "CHED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
  {
    name: "Abhinav Sahani",
    Year: "Pre Final Year",
    Branch: "CHED",
    photo: "/images/Shivam Sir Faculty Advisor.jpg",
  },
];

function Members() {
  return (
    <>


      <Typography
        variant="h4"
        component="h2"
        align="center"
        sx={{ fontFamily: 'serif', color: 'gray', mb:10, mt: 10  }}
      >
        Club Members
      </Typography>

      <Grid container spacing={5} justifyContent="center" sx={{ px: 2 }}>
        {members.map((member, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                maxWidth: 360,
                height: 380,
                borderRadius: 3,
                boxShadow: 3,
                overflow: "hidden",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: 10,
                  transform: "scale(1.04)",
                },
                cursor: "pointer",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ position: 'relative', height: 280, overflow: 'hidden' }}>
                <CardMedia
                  component="img"
                  image={member.photo}
                  alt={member.name}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: "transform 0.5s ease",
                    borderRadius: '0 0 6rem 6rem',
                    // "&:hover": {
                    //   transform: "scale(1.08)",
                    // },
                    filter: 'brightness(0.85)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '25%',
                    background: 'linear-gradient(to top, rgba(255, 255, 255, 0), transparent)',
                    borderRadius: '0 0 16px 16px',
                  }}
                />
              </Box>

              <CardContent sx={{ textAlign: "center", pt: 3, flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {member.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.3 }}>
                  Year: {member.Year}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Branch: {member.Branch}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default Members;
