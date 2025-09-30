// import * as React from 'react';
// import AppBar from '@mui/material/AppBar';
// import Box from '@mui/material/Box';
// import Toolbar from '@mui/material/Toolbar';
// import IconButton from '@mui/material/IconButton';
// import Typography from '@mui/material/Typography';
// import Menu from '@mui/material/Menu';
// import MenuIcon from '@mui/icons-material/Menu';
// import Container from '@mui/material/Container';
// import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
// import Tooltip from '@mui/material/Tooltip';
// import MenuItem from '@mui/material/MenuItem';
// import AdbIcon from '@mui/icons-material/Adb';
// import Drawer from "@mui/material/Drawer";
// import Divider from "@mui/material/Divider";
// import PeopleIcon from "@mui/icons-material/People";
// import EventIcon from "@mui/icons-material/Event";
// import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
// import CampaignIcon from "@mui/icons-material/Campaign";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import HomeIcon from "@mui/icons-material/Home";
// import { Link } from 'react-router-dom';
// import { motion } from "framer-motion";
// // import Typography from "@mui/material/Typography";

// // const pages = ['Members', 'Events', 'Gallery', 'Notice', 'Upload', ];
// const pages = [
//   { label: "Home", icon: <HomeIcon /> , path: "/" },
//   { label: "Members", icon: <PeopleIcon /> , path: "/Members" },
//   { label: "Events", icon: <EventIcon /> , path: "/Events" },
//   { label: "Gallery", icon: <PhotoLibraryIcon />, path: "/Gallery" },
//   { label: "Notice", icon: <CampaignIcon /> , path: "/Notice" },
//   { label: "Upload", icon: <CloudUploadIcon /> , path: "/Upload" },
// ];
// const text = "The Social Engineer's Board";

//   const letterVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: (i) => ({
//       opacity: 1,
//       y: 0,
//       transition: {
//         delay: i * 0.05,
//         duration: 0.4,
//       },
//     }),
//   };

// const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

// function Navbar() {
//   const [anchorElNav, setAnchorElNav] = React.useState(null);
//   const [anchorElUser, setAnchorElUser] = React.useState(null);

//   const handleOpenNavMenu = (event) => {
//     setAnchorElNav(event.currentTarget);
//   };

//   const handleCloseNavMenu = () => {
//     setAnchorElNav(null);
//   };

//   return (
//     <AppBar  position="fixed">
//       <Container className="   text-white shadow-md h-15"  maxWidth="xl">
//         <Toolbar disableGutters>
//             <a href="/">
//             <img  className='rounded-full w-12 bg-blue-800 ' src="\images\seblogo-removebg-preview.png" alt="" />
//             </a>
// <motion.div
//       initial="hidden"
//       animate="visible"
//       exit="hidden"
//       variants={{
//         visible: {
//           transition: {
//             staggerChildren: 0.05,
//           },
//         },
//       }}
//       transition={{ repeat: Infinity, repeatType: "mirror", duration: 5 }}
//     >
//       <Typography
//         variant="h6"
//         component="a"
//         href="/"
//         sx={{
//           display: { xs: "none", md: "flex" },
//           fontFamily: "Montserrat, sans-serif",
//           fontWeight: 800,
//           fontSize: "1.25rem",
//           textDecoration: "none",
//           background: "linear-gradient(90deg, #e1e3e6ff, #FFC107, #32269cff)",
//           backgroundSize: "200% 200%",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//         }}
//       >
//         {text.split("").map((char, i) => (
//           <motion.span
//             key={i}
//             custom={i}
//             variants={letterVariants}
//             style={{ display: "inline-block" }}
//           >
//             {char === " " ? "\u00A0" : char}
//           </motion.span>
//         ))}
//       </Typography>
//     </motion.div>


// {/* //todo writing for seb small size */}
//           <Typography
//           className='hidden md:block lg:hidden'
//   variant="h6"
//   noWrap
//   component="a"
//   href="/"
//   sx={{
//     display: { xs: 'none', md: 'flex' },
//     fontFamily: 'Montserrat, sans-serif',
//     fontWeight: 800,
//     fontSize: '1.25rem',
//     background: 'linear-gradient(90deg, #0047AB, #FFC107, #32269cff)',
//     backgroundSize: '200% 200%',
//     WebkitBackgroundClip: 'text',
//     WebkitTextFillColor: 'transparent',
//     animation: 'gradientMove 6s ease infinite',
//     textDecoration: 'none',
//   }}
// >
//   SEB
// </Typography>
    

//           <Box  sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
//             <IconButton
//               size="large"
//               aria-label="account of current user"
//               aria-controls="menu-appbar"
//               aria-haspopup="true"
//               onClick={handleOpenNavMenu}
//               color="inherit"
//             >
//               <MenuIcon />
//             </IconButton>
//             <Menu
//               id="menu-appbar"
//               anchorEl={anchorElNav}
//               anchorOrigin={{
//                 vertical: 'bottom',
//                 horizontal: 'left',
//               }}
//               keepMounted
//               transformOrigin={{
//                 vertical: 'top',
//                 horizontal: 'left',
//               }}
//               open={Boolean(anchorElNav)}
//               onClose={handleCloseNavMenu}
//               sx={{ display: { xs: 'block', md: 'none' } }}
//             >
             
//               {
//   pages.map((page) => (
//     <MenuItem key={page.label} onClick={handleCloseNavMenu}
//     // todo Add this line to  connect link
//       component = {Link}
//         to = {page.path}
//     >
//       <Typography sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//          {page.label}
//       </Typography>
//     </MenuItem>
//   ))
// }

//             </Menu>
//           </Box>
//           <Box className='shadow hover:shadow-lg' sx={{ ml: "20%", flexGrow: 1, display: { xs: 'none', md: 'flex'  } }}>
//             {pages.map((page) => (
//               <Button
//                 key={page.label}
//                 onClick={handleCloseNavMenu}
//                 //todo To Navigate through Buttons
//                  component = {Link}
//                   to = {page.path}
//                 sx={{ my: 2,mx:1, color: 'white', display: 'block',  '&:hover': {
//       backgroundColor: 'transparent', // removes the blue hover
//       color: '#FFD700', // optional: change text/icon color on hover (e.g., gold)
//     }, }}
//               >
//                 <div className='flex' >
//                  <div>
//                {page.icon} 
//                  </div> &nbsp; &nbsp;
//                  <div>
//                {page.label}
//                  </div>
                
//                 </div>
//               </Button>
//             ))}

//           </Box>
//             {/* for mmmut */}
//                <Typography  variant="h6" noWrap component="a"
//             href="https://mmmut.ac.in/"
//             sx={{
//               display: { xs: 'none', md: 'flex' },
//               fontFamily: 'montserrat',
//               fontWeight: 700,
//               letterSpacing: '.1rem',
//               color: 'inherit',
//               textDecoration: 'none',
//             }}
//           >
//             MMMUT
//           </Typography>
//               <a href="https://mmmut.ac.in/">
//             <img  className=' ml-1 rounded-full w-10 bg-blue-800 ' src="\public\images\mmmut logo.jpeg" alt="" />
//             </a>
//         </Toolbar>
//       </Container>
//     </AppBar>
//   );
// }
// export default Navbar;

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { Link } from 'react-router-dom';
import PeopleIcon from "@mui/icons-material/People";
import EventIcon from "@mui/icons-material/Event";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import CampaignIcon from "@mui/icons-material/Campaign";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import HomeIcon from "@mui/icons-material/Home";
import { motion, AnimatePresence } from "framer-motion";
import GoogleIcon from "@mui/icons-material/Google";

const pages = [
  { label: "Home", icon: <HomeIcon />, path: "/" },
  { label: "Members", icon: <PeopleIcon />, path: "/Members" },
  { label: "Events", icon: <EventIcon />, path: "/Events" },
  // { label: "Gallery", icon: <PhotoLibraryIcon />, path: "/Gallery" },
  { label: "Notice", icon: <CampaignIcon />, path: "/Notice" },
  { label: "Upload", icon: <CloudUploadIcon />, path: "/Upload" },
  // { label: "Sign In", icon: <CloudUploadIcon />, path: "/http://localhost:5000/auth/google" },

];

const text = "The Social Engineer's Board";

const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.06,
    }
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    }
  }
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
};

function AnimatedTitle() {
  const letters = text.split("");
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    const interval = setInterval(() => setShow(v => !v), 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ minHeight: 48, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            style={{ display: "flex" }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            key={show.toString()}
          >
            {letters.map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                style={{
                  fontWeight: 800,
                  fontSize: "1.5rem",
                  fontFamily: "Montserrat, sans-serif",
                  background: "linear-gradient(90deg, #f2f1eeff, #4fa8a8ff, #a6ad7dff 85%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  whiteSpace: char === " " ? "pre" : "normal",
                  marginRight: char === " " ? "0.15em" : 0,
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backdropFilter: "blur(8px)",
        // background: "rgba(30, 34, 66, 0.87)",
        borderBottom: "1.5px solid #32326c36",
        boxShadow: "0 2px 17px 0 #32269c22"
      }}
    >
      <Container maxWidth="xl" sx={{ py: 1 }}>
        <Toolbar disableGutters variant="dense">

          {/* Logo */}
          <a href="/">
            <img
              src="/images/seblogo-removebg-preview.png"
              alt="Logo"
              style={{ width: 44, borderRadius: "50%" }}
            />
          </a>

          {/* Animated Title */}
          <Box sx={{ ml: 2, display: { xs: 'none', md: 'flex' }, alignItems: "center" }}>
            <AnimatedTitle />
          </Box>

          {/* Mobile Logo Text */}
          <Typography
            variant="h6"
            component="a"
            href="/"
            sx={{
              ml: 2,
              display: { xs: "flex", md: "none" },
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 800,
              fontSize: '1.25rem',
              background: "linear-gradient(90deg, #0047AB, #FFC107, #32269cff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textDecoration: 'none',
            }}
          >
            SEB
          </Typography>

          {/* Hamburger Menu for small screens */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: "flex-end" }}>
            <IconButton
              size="large"
              color="inherit"
              onClick={handleOpenNavMenu}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map(({ label, icon, path }) => (
                <MenuItem
                  key={label}
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={path}
                  sx={{ px: 2, py: 1, '&:hover': { bgcolor: "#335ed529" } }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {icon}
                    {label}
                  </Box>
                </MenuItem>
              ))}
              
            </Menu>
          </Box>

          {/* Navigation for medium/large screens */}
          <Box
            sx={{
              ml: 6,
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 2
            }}
          >
            {pages.map(({ label, icon, path }) => (
              <Button
                key={label}
                component={Link}
                to={path}
                sx={{
                  color: "white",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  position: "relative",
                  px: 1.2,
                  fontSize: "1rem",
                  letterSpacing: ".03em",
                  background: "transparent",
                  '&:after': {
                    content: "''",
                    display: "block",
                    position: "absolute",
                    left: "22%",
                    bottom: 6,
                    width: 0,
                    height: 2.5,
                    background: "linear-gradient(90deg,#FFC107, #32269cff 85%)",
                    borderRadius: 7,
                    transition: "width 0.3s cubic-bezier(.5,0,0,1)",
                  },
                  '&:hover:after': {
                    width: "60%",
                  },
                  '&:hover': {
                    color: "#FFD700",
                    background: "rgba(255,255,255,0.06)"
                  },
                }}
              >
                {icon}
                {label}
              </Button>
            ))}
          </Box>

          {/* MMMUT Logo */}
          <Typography
            variant="h6"
            component="a"
            href="https://mmmut.ac.in/"
            sx={{
              ml: 4,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'montserrat',
              fontWeight: 700,
              color: 'inherit',
              fontSize: "1.07rem",
              textDecoration: 'none',
              letterSpacing: '.1rem'
            }}
          >
            MMMUT
          </Typography>
          <a href="https://mmmut.ac.in/">
            <img
              className='ml-2 rounded-full bg-blue-800'
              style={{ width: 38, border: "2px solid #5100D2", boxShadow: "0 1px 6px #008ffb49" }}
              src="/images/mmmut logo.jpeg"
              alt="MMMU Logo"
            />
          </a>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
