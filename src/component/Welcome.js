import { Grid, Typography, Box, Button, Container, Hidden, useTheme, useMediaQuery } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { useState, useEffect } from "react";

// Custom styles with enhanced animations
const useStyles = makeStyles((theme) => ({
  welcomeContainer: {
    minHeight: "100vh",
    background: `linear-gradient(-45deg, #7E102C, #58423F, #D7A9A8, #E1D3CC)`,
    backgroundSize: "400% 400%",
    animation: "$gradientShift 15s ease infinite",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
  },
  "@keyframes gradientShift": {
    "0%": {
      backgroundPosition: "0% 50%",
    },
    "50%": {
      backgroundPosition: "100% 50%",
    },
    "100%": {
      backgroundPosition: "0% 50%",
    },
  },
  glassCard: {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(20px)",
    borderRadius: "30px",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    padding: "60px 40px",
    boxShadow: `
      0 8px 32px 0 rgba(31, 38, 135, 0.37),
      inset 0 4px 20px 0 rgba(255, 255, 255, 0.1)
    `,
    animation: "$fadeInUp 1s ease-out",
    position: "relative",
    zIndex: 2,
    [theme.breakpoints.down('sm')]: {
      padding: "40px 20px",
      margin: "20px",
    },
  },
  jobPortalText: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
    background: "linear-gradient(45deg, #E1D4C1, #E1D3CC, #D7A9A8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
    marginBottom: "10px",
    animation: "$fadeInUp 1s ease-out 0.5s both",
    lineHeight: 1.1,
    fontSize: "5rem",
    [theme.breakpoints.down('md')]: {
      fontSize: "4rem",
    },
    [theme.breakpoints.down('sm')]: {
      fontSize: "3rem",
    },
    [theme.breakpoints.down('xs')]: {
      fontSize: "2.5rem",
    },
  },
  mainHeading: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
    color: "#E1D4C1",
    marginBottom: "20px",
    animation: "$fadeInUp 1s ease-out",
    fontSize: "2.5rem",
    [theme.breakpoints.down('sm')]: {
      fontSize: "2rem",
    },
    [theme.breakpoints.down('xs')]: {
      fontSize: "1.8rem",
    },
  },
  subtitle: {
    color: "#E1D3CC",
    fontFamily: "'Raleway', sans-serif",
    marginBottom: "40px",
    fontWeight: 300,
    lineHeight: 1.6,
    fontSize: "1.3rem",
    animation: "$fadeInUp 1s ease-out 1s both",
    [theme.breakpoints.down('sm')]: {
      fontSize: "1.1rem",
    },
    [theme.breakpoints.down('xs')]: {
      fontSize: "1rem",
    },
  },
  animatedShape: {
    position: "absolute",
    borderRadius: "50%",
    opacity: 0.2,
    filter: "blur(60px)",
    animation: "$float 20s ease-in-out infinite",
  },
  shape1: {
    width: "400px",
    height: "400px",
    top: "10%",
    left: "5%",
    background: "#D7A9A8",
    [theme.breakpoints.down('sm')]: {
      width: "200px",
      height: "200px",
    },
  },
  shape2: {
    width: "500px",
    height: "500px",
    bottom: "5%",
    right: "5%",
    background: "#7E102C",
    animation: "$floatReverse 25s ease-in-out infinite !important",
    [theme.breakpoints.down('sm')]: {
      width: "250px",
      height: "250px",
    },
  },
  shape3: {
    width: "300px",
    height: "300px",
    top: "50%",
    left: "70%",
    background: "#E1D4C1",
    animation: "$float 30s ease-in-out infinite !important",
    [theme.breakpoints.down('sm')]: {
      width: "150px",
      height: "150px",
      left: "60%",
    },
  },
  "@keyframes float": {
    "0%, 100%": {
      transform: "translate(0, 0) scale(1) rotate(0deg)",
    },
    "33%": {
      transform: "translate(100px, -80px) scale(1.3) rotate(120deg)",
    },
    "66%": {
      transform: "translate(-120px, 100px) scale(0.8) rotate(240deg)",
    },
  },
  "@keyframes floatReverse": {
    "0%, 100%": {
      transform: "translate(0, 0) scale(1.2) rotate(0deg)",
    },
    "33%": {
      transform: "translate(-150px, 80px) scale(0.9) rotate(-120deg)",
    },
    "66%": {
      transform: "translate(120px, -100px) scale(1.4) rotate(-240deg)",
    },
  },
  styledButton: {
    background: "linear-gradient(45deg, #7E102C, #58423F, #7E102C)",
    backgroundSize: "200% 200%",
    color: "#E1D4C1",
    borderRadius: "30px",
    padding: "16px 48px",
    fontWeight: "bold",
    textTransform: "none",
    fontSize: "1.2rem",
    boxShadow: `
      0 6px 20px rgba(126, 16, 44, 0.4),
      inset 0 2px 8px rgba(255, 255, 255, 0.2)
    `,
    border: "none",
    position: "relative",
    overflow: "hidden",
    animation: "$buttonFloat 3s ease-in-out infinite",
    transition: "all 0.4s ease",
    "&:hover": {
      background: "linear-gradient(45deg, #58423F, #7E102C, #58423F)",
      transform: "translateY(-5px) scale(1.05)",
      boxShadow: "0 12px 30px rgba(126, 16, 44, 0.6)",
      animation: "none",
    },
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
      transition: "left 0.5s ease",
    },
    "&:hover::before": {
      left: "100%",
    },
    [theme.breakpoints.down('sm')]: {
      padding: "14px 36px",
      fontSize: "1.1rem",
    },
  },
  "@keyframes buttonFloat": {
    "0%, 100%": {
      transform: "translateY(0)",
    },
    "50%": {
      transform: "translateY(-8px)",
    },
  },
  floatingElement: {
    position: "absolute",
    animation: "$elementFloat 6s ease-in-out infinite",
    zIndex: 1,
  },
  floatingElement1: {
    top: "15%",
    right: "15%",
    width: "80px",
    height: "80px",
    background: "linear-gradient(45deg, #D7A9A8, #E1D3CC)",
    borderRadius: "20px",
    opacity: 0.7,
    boxShadow: "0 8px 25px rgba(215, 169, 168, 0.4)",
    [theme.breakpoints.down('sm')]: {
      width: "50px",
      height: "50px",
    },
  },
  floatingElement2: {
    bottom: "25%",
    left: "10%",
    width: "60px",
    height: "60px",
    background: "linear-gradient(45deg, #E1D4C1, #D7A9A8)",
    borderRadius: "50%",
    opacity: 0.6,
    animation: "$elementFloatReverse 7s ease-in-out infinite !important",
    boxShadow: "0 6px 20px rgba(225, 212, 193, 0.4)",
    [theme.breakpoints.down('sm')]: {
      width: "40px",
      height: "40px",
    },
  },
  floatingElement3: {
    top: "60%",
    right: "25%",
    width: "70px",
    height: "70px",
    background: "linear-gradient(45deg, #7E102C, #58423F)",
    borderRadius: "15px",
    opacity: 0.5,
    animation: "$elementFloat 8s ease-in-out infinite !important",
    boxShadow: "0 6px 20px rgba(126, 16, 44, 0.4)",
    [theme.breakpoints.down('sm')]: {
      width: "45px",
      height: "45px",
    },
  },
  "@keyframes elementFloat": {
    "0%, 100%": {
      transform: "translateY(0) rotate(0deg) scale(1)",
    },
    "25%": {
      transform: "translateY(-25px) rotate(90deg) scale(1.1)",
    },
    "50%": {
      transform: "translateY(-10px) rotate(180deg) scale(0.9)",
    },
    "75%": {
      transform: "translateY(-35px) rotate(270deg) scale(1.05)",
    },
  },
  "@keyframes elementFloatReverse": {
    "0%, 100%": {
      transform: "translateY(0) rotate(0deg) scale(1)",
    },
    "25%": {
      transform: "translateY(20px) rotate(-90deg) scale(1.1)",
    },
    "50%": {
      transform: "translateY(5px) rotate(-180deg) scale(0.9)",
    },
    "75%": {
      transform: "translateY(30px) rotate(-270deg) scale(1.05)",
    },
  },
  fadeIn: {
    animation: "$fadeInUp 1s ease-out",
  },
  fadeInDelayed: {
    animation: "$fadeInUp 1s ease-out 0.5s both",
  },
  fadeInMoreDelayed: {
    animation: "$fadeInUp 1s ease-out 1s both",
  },
  "@keyframes fadeInUp": {
    "0%": {
      opacity: 0,
      transform: "translateY(50px)",
    },
    "100%": {
      opacity: 1,
      transform: "translateY(0)",
    },
  },
  statsContainer: {
    marginTop: "60px",
    animation: "$fadeInUp 1s ease-out 1.5s both",
  },
  statItem: {
    textAlign: "center",
    padding: "20px",
  },
  statNumber: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "2.5rem",
    fontWeight: 700,
    color: "#E1D4C1",
    marginBottom: "8px",
    [theme.breakpoints.down('sm')]: {
      fontSize: "2rem",
    },
  },
  statLabel: {
    fontFamily: "'Raleway', sans-serif",
    color: "#E1D3CC",
    fontSize: "0.9rem",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "1px",
    [theme.breakpoints.down('sm')]: {
      fontSize: "0.8rem",
    },
  },
  featureGrid: {
    marginTop: "40px",
  },
  featureItem: {
    textAlign: "center",
    padding: "20px",
    animation: "$fadeInUp 1s ease-out 2s both",
  },
  featureIcon: {
    fontSize: "3rem",
    color: "#D7A9A8",
    marginBottom: "15px",
    [theme.breakpoints.down('sm')]: {
      fontSize: "2.5rem",
    },
  },
  featureText: {
    fontFamily: "'Raleway', sans-serif",
    color: "#E1D4C1",
    fontSize: "1rem",
    [theme.breakpoints.down('sm')]: {
      fontSize: "0.9rem",
    },
  },
  scrollIndicator: {
    position: "absolute",
    bottom: "30px",
    left: "50%",
    transform: "translateX(-50%)",
    animation: "$bounce 2s infinite",
    color: "#E1D4C1",
    fontSize: "2rem",
    cursor: "pointer",
    zIndex: 2,
  },
  "@keyframes bounce": {
    "0%, 20%, 50%, 80%, 100%": {
      transform: "translateX(-50%) translateY(0)",
    },
    "40%": {
      transform: "translateX(-50%) translateY(-10px)",
    },
    "60%": {
      transform: "translateX(-50%) translateY(-5px)",
    },
  },
  errorText: {
    fontFamily: "'Playfair Display', serif",
    color: "#E1D4C1",
    fontSize: "8rem",
    fontWeight: 700,
    marginBottom: "20px",
    animation: "$fadeInUp 1s ease-out",
    [theme.breakpoints.down('sm')]: {
      fontSize: "5rem",
    },
  },
}));

const Welcome = (props) => {
  const classes = useStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleExploreClick = () => {
    // Scroll to features section or navigate
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box className={classes.welcomeContainer}>
      {/* Enhanced background shapes */}
      <Box className={`${classes.animatedShape} ${classes.shape1}`} />
      <Box className={`${classes.animatedShape} ${classes.shape2}`} />
      <Box className={`${classes.animatedShape} ${classes.shape3}`} />

      {/* Floating elements */}
      <Box className={`${classes.floatingElement} ${classes.floatingElement1}`} />
      <Box className={`${classes.floatingElement} ${classes.floatingElement2}`} />
      <Box className={`${classes.floatingElement} ${classes.floatingElement3}`} />

      {/* Mouse parallax effect */}
      <Box
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(225, 212, 193, 0.1) 0%, transparent 50%)`,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <Container maxWidth="lg">
        <Grid
          container
          justifyContent="center"
          alignItems="center"
          style={{ minHeight: "100vh", position: "relative" }}
        >
          <Grid item xs={12} md={10} lg={8}>
            <Box className={classes.glassCard}>
              <Typography
                variant="h3"
                align="center"
                gutterBottom
                className={classes.mainHeading}
              >
                Find Your Dream
              </Typography>

              <Box className={classes.jobPortalText}>
                Job Portal
              </Box>

              <Typography
                variant="h6"
                align="center"
                className={classes.subtitle}
              >
                Discover amazing opportunities that match your skills and passion. 
                Join thousands of professionals finding their perfect career path.
              </Typography>

              <Box textAlign="center" mt={4}>
                <Button 
                  className={classes.styledButton}
                  onClick={handleExploreClick}
                >
                  Explore Jobs
                </Button>
              </Box>

              {/* Stats Section */}
              <Grid container className={classes.statsContainer} spacing={4}>
                <Grid item xs={12} sm={4}>
                  <Box className={classes.statItem}>
                    <Typography className={classes.statNumber}>10K+</Typography>
                    <Typography className={classes.statLabel}>Jobs Posted</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box className={classes.statItem}>
                    <Typography className={classes.statNumber}>5K+</Typography>
                    <Typography className={classes.statLabel}>Companies</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box className={classes.statItem}>
                    <Typography className={classes.statNumber}>50K+</Typography>
                    <Typography className={classes.statLabel}>Candidates</Typography>
                  </Box>
                </Grid>
              </Grid>

              {/* Features Grid */}
              <Grid container className={classes.featureGrid} spacing={3}>
                <Grid item xs={12} md={4}>
                  <Box className={classes.featureItem}>
                    <Typography className={classes.featureIcon}>💼</Typography>
                    <Typography className={classes.featureText}>
                      Premium Job Listings
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box className={classes.featureItem}>
                    <Typography className={classes.featureIcon}>⚡</Typography>
                    <Typography className={classes.featureText}>
                      Instant Applications
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box className={classes.featureItem}>
                    <Typography className={classes.featureIcon}>🎯</Typography>
                    <Typography className={classes.featureText}>
                      Smart Matching
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Scroll Indicator */}
      {!isMobile && (
        <Box className={classes.scrollIndicator} onClick={handleExploreClick}>
          ↓
        </Box>
      )}
    </Box>
  );
};

export const ErrorPage = (props) => {
  const classes = useStyles();
  const theme = useTheme();

  return (
    <Box className={classes.welcomeContainer}>
      <Container>
        <Grid
          container
          justifyContent="center"
          alignItems="center"
          style={{ minHeight: "100vh" }}
        >
          <Grid item xs={12} md={6}>
            <Box className={classes.glassCard}>
              <Typography
                variant="h1"
                align="center"
                className={classes.errorText}
              >
                404
              </Typography>
              
              <Typography
                variant="h4"
                align="center"
                className={classes.fadeInDelayed}
                style={{
                  color: "#E1D3CC",
                  fontFamily: "'Raleway', sans-serif",
                  marginBottom: "30px",
                }}
              >
                Oops! Page Not Found
              </Typography>
              
              <Typography
                variant="body1"
                align="center"
                className={classes.fadeInMoreDelayed}
                style={{
                  color: "#E1D4C1",
                  fontFamily: "'Raleway', sans-serif",
                  marginBottom: "40px",
                  opacity: 0.8,
                  fontSize: "1.1rem",
                }}
              >
                The page you're looking for seems to have wandered off.
                Let's get you back on track!
              </Typography>
              
              <Box textAlign="center">
                <Button className={classes.styledButton}>
                  Go Home
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Welcome;