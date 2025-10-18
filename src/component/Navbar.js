import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  makeStyles,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Fade,
} from "@material-ui/core";
import {
  Menu as MenuIcon,
  AccountCircle,
  WorkOutline,
  Home,
  Person,
  ExitToApp,
  BusinessCenter,
  Group,
} from "@material-ui/icons";
import { useHistory } from "react-router-dom";
import { useState } from "react";

import isAuth, { userType } from "../lib/isAuth";

const useStyles = makeStyles((theme) => ({
  appBar: {
    background: "rgba(126, 16, 44, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 20px 0 rgba(0, 0, 0, 0.1)",
    borderBottom: `1px solid rgba(225, 212, 193, 0.2)`,
  },
  toolbar: {
    minHeight: "70px",
  },
  title: {
    flexGrow: 1,
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
    fontSize: "1.8rem",
    background: "linear-gradient(45deg, #E1D4C1, #D7A9A8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "scale(1.05)",
    },
  },
  navButton: {
    color: "#E1D4C1",
    fontFamily: "'Raleway', sans-serif",
    fontWeight: 500,
    fontSize: "0.9rem",
    margin: "0 8px",
    padding: "8px 16px",
    borderRadius: "20px",
    transition: "all 0.3s ease",
    position: "relative",
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      background: "linear-gradient(90deg, transparent, rgba(225, 212, 193, 0.1), transparent)",
      transition: "left 0.5s ease",
    },
    "&:hover": {
      background: "rgba(225, 212, 193, 0.1)",
      transform: "translateY(-2px)",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      "&::before": {
        left: "100%",
      },
    },
    "& .MuiButton-startIcon": {
      color: "#D7A9A8",
    },
  },
  activeButton: {
    background: "rgba(225, 212, 193, 0.15) !important",
    border: "1px solid rgba(225, 212, 193, 0.3)",
  },
  menuButton: {
    color: "#E1D4C1",
    marginLeft: "10px",
  },
  mobileMenu: {
    "& .MuiPaper-root": {
      background: "rgba(126, 16, 44, 0.95)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(225, 212, 193, 0.2)",
      borderRadius: "10px",
      marginTop: "10px",
    },
  },
  menuItem: {
    color: "#E1D4C1",
    fontFamily: "'Raleway', sans-serif",
    "&:hover": {
      background: "rgba(225, 212, 193, 0.1)",
    },
    "& .MuiSvgIcon-root": {
      color: "#D7A9A8",
      marginRight: "10px",
    },
  },
  authButtons: {
    display: "flex",
    gap: "8px",
  },
  loginButton: {
    color: "#E1D4C1",
    border: "1px solid #E1D4C1",
    borderRadius: "20px",
    padding: "6px 20px",
    fontFamily: "'Raleway', sans-serif",
    fontWeight: 500,
    transition: "all 0.3s ease",
    "&:hover": {
      background: "#E1D4C1",
      color: "#7E102C",
      transform: "translateY(-2px)",
      boxShadow: "0 4px 12px rgba(225, 212, 193, 0.3)",
    },
  },
  signupButton: {
    background: "linear-gradient(45deg, #E1D4C1, #D7A9A8)",
    color: "#7E102C",
    borderRadius: "20px",
    padding: "6px 20px",
    fontFamily: "'Raleway', sans-serif",
    fontWeight: 600,
    transition: "all 0.3s ease",
    "&:hover": {
      background: "linear-gradient(45deg, #D7A9A8, #E1D4C1)",
      transform: "translateY(-2px)",
      boxShadow: "0 4px 12px rgba(225, 212, 193, 0.4)",
    },
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  icon: {
    color: "#D7A9A8",
  },
}));

const Navbar = (props) => {
  const classes = useStyles();
  let history = useHistory();
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);

  const handleClick = (location) => {
    console.log(location);
    history.push(location);
    setMobileMenuAnchor(null);
    setProfileMenuAnchor(null);
  };

  const handleMobileMenu = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenu = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setMobileMenuAnchor(null);
    setProfileMenuAnchor(null);
  };

  const renderRecruiterMenu = () => (
    <>
      <Button
        className={classes.navButton}
        startIcon={<Home className={classes.icon} />}
        onClick={() => handleClick("/home")}
      >
        Home
      </Button>
      <Button
        className={classes.navButton}
        startIcon={<WorkOutline className={classes.icon} />}
        onClick={() => handleClick("/addjob")}
      >
        Add Jobs
      </Button>
      <Button
        className={classes.navButton}
        startIcon={<BusinessCenter className={classes.icon} />}
        onClick={() => handleClick("/myjobs")}
      >
        My Jobs
      </Button>
      <Button
        className={classes.navButton}
        startIcon={<Group className={classes.icon} />}
        onClick={() => handleClick("/employees")}
      >
        Employees
      </Button>
    </>
  );

  const renderApplicantMenu = () => (
    <>
      <Button
        className={classes.navButton}
        startIcon={<Home className={classes.icon} />}
        onClick={() => handleClick("/home")}
      >
        Home
      </Button>
      <Button
        className={classes.navButton}
        startIcon={<WorkOutline className={classes.icon} />}
        onClick={() => handleClick("/applications")}
      >
        Applications
      </Button>
    </>
  );

  const renderMobileMenu = () => (
    <Menu
      anchorEl={mobileMenuAnchor}
      keepMounted
      open={Boolean(mobileMenuAnchor)}
      onClose={handleClose}
      className={classes.mobileMenu}
      TransitionComponent={Fade}
    >
      {isAuth() ? (
        userType() === "recruiter" ? (
          [
            { label: "Home", path: "/home", icon: <Home /> },
            { label: "Add Jobs", path: "/addjob", icon: <WorkOutline /> },
            { label: "My Jobs", path: "/myjobs", icon: <BusinessCenter /> },
            { label: "Employees", path: "/employees", icon: <Group /> },
          ].map((item) => (
            <MenuItem
              key={item.path}
              onClick={() => handleClick(item.path)}
              className={classes.menuItem}
            >
              {item.icon}
              {item.label}
            </MenuItem>
          ))
        ) : (
          [
            { label: "Home", path: "/home", icon: <Home /> },
            { label: "Applications", path: "/applications", icon: <WorkOutline /> },
          ].map((item) => (
            <MenuItem
              key={item.path}
              onClick={() => handleClick(item.path)}
              className={classes.menuItem}
            >
              {item.icon}
              {item.label}
            </MenuItem>
          ))
        )
      ) : (
        [
          { label: "Login", path: "/login", icon: <Person /> },
          { label: "Signup", path: "/signup", icon: <ExitToApp /> },
        ].map((item) => (
          <MenuItem
            key={item.path}
            onClick={() => handleClick(item.path)}
            className={classes.menuItem}
          >
            {item.icon}
            {item.label}
          </MenuItem>
        ))
      )}
    </Menu>
  );

  const renderProfileMenu = () => (
    <Menu
      anchorEl={profileMenuAnchor}
      keepMounted
      open={Boolean(profileMenuAnchor)}
      onClose={handleClose}
      className={classes.mobileMenu}
      TransitionComponent={Fade}
    >
      <MenuItem
        onClick={() => handleClick("/profile")}
        className={classes.menuItem}
      >
        <Person />
        Profile
      </MenuItem>
      <MenuItem
        onClick={() => handleClick("/logout")}
        className={classes.menuItem}
      >
        <ExitToApp />
        Logout
      </MenuItem>
    </Menu>
  );

  return (
    <AppBar position="fixed" className={classes.appBar}>
      <Toolbar className={classes.toolbar}>
        <Typography
          variant="h6"
          className={classes.title}
          onClick={() => handleClick("/")}
        >
          JobPortal
        </Typography>

        {/* Desktop Menu */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
          {isAuth() ? (
            <>
              {userType() === "recruiter" ? renderRecruiterMenu() : renderApplicantMenu()}
              <IconButton
                className={classes.menuButton}
                onClick={handleProfileMenu}
                size="large"
              >
                <AccountCircle />
              </IconButton>
            </>
          ) : (
            <div className={classes.authButtons}>
              <Button
                className={classes.loginButton}
                onClick={() => handleClick("/login")}
              >
                Login
              </Button>
              <Button
                className={classes.signupButton}
                onClick={() => handleClick("/signup")}
              >
                Signup
              </Button>
            </div>
          )}
        </Box>

        {/* Mobile Menu Button */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton
            className={classes.menuButton}
            onClick={handleMobileMenu}
            size="large"
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Menus */}
        {renderMobileMenu()}
        {renderProfileMenu()}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;