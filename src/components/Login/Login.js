import React, { useState, useEffect } from "react";
// import React from "react";
import {
  Box,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  useMediaQuery, Typography
} from "@mui/material";
// import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

import { Person, Visibility, VisibilityOff } from "@mui/icons-material";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/loginimg.png"; // Background image
import companyLogo from "../../assets/logo 1.png"; // Company logo
import "./Login.css";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUser] = useState('');
  const [message, setMessage] = useState(false);
  const isMobile = useMediaQuery("(max-width:600px)");
  const isTablet = useMediaQuery("(max-width:960px)");
  const navigate = useNavigate();
 
const handleLogin = async () => {
  try {
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        username,
        password
      })
    };

    const response = await fetch("https://ameliaapp.sincera.net/dev/api/get_token", requestOptions);

    if (!response.ok) {
      setMessage(true); // show error message
      console.error("Login failed:", response.status);
      return;
    }

    const result = await response.json();
    console.log("Login success:", result);

    // Save token and user data
    localStorage.setItem("access_token", result.access_token);
    localStorage.setItem("username", username);
    localStorage.setItem("userType", result.usertype || "user");
    localStorage.setItem("pageNumber", 1);
    localStorage.setItem("currentpageNumber", 1);
    localStorage.setItem("previousPageNumber", 0);
    localStorage.setItem("rowsperpage", result.usertype === "admin" ? 10 : 10);

    setUsername(username);

    // Navigate based on user type
    if (result.usertype === "admin") {
      navigate("/date");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {
    console.error("Login error:", error);
    setMessage(true);
  }

  console.log("Login attempt:", username, password);
};

  const apiCallDate = async () => {
    try {
     

      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json"
        },
      };

      const response = await fetch(
        `https://ameliaapp.sincera.net/dev/api/get-analysis-dates-from-db`,
        requestOptions
      );

      const result = await response.json();
      console.log("Export result:", result);

      if (result.status === 'success') {
        const todayString = result.analytics_datarange_in_db[0].MaxDate; // e.g., "04/14/2025 10:10"
        const today = new Date(todayString);
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 7);

        // Format manually to 'MM/DD/YYYY HH:mm'
        const formatTwoDigits = (num) => num.toString().padStart(2, '0');

        const formattedDate = `${formatTwoDigits(sevenDaysAgo.getMonth() + 1)}/` +
          `${formatTwoDigits(sevenDaysAgo.getDate())}/` +
          `${sevenDaysAgo.getFullYear()} ` +
          `${formatTwoDigits(sevenDaysAgo.getHours())}:` +
          `${formatTwoDigits(sevenDaysAgo.getMinutes())}`;

        console.log(formattedDate); // e.g., "04/07/2025 10:10"
        localStorage.setItem("startDate", result.analytics_datarange_in_db[0].MinDate);
        localStorage.setItem('endDate', result.analytics_datarange_in_db[0].MaxDate)

        // await getDetails(formattedDate,result.analytics_datarange_in_db[0].MaxDate);
      }

    } catch (error) {
      console.error("fetchDataFromAPI error:", error);
    }
  }


  return (
    <Box
      display="flex"
      flexDirection={isTablet ? "column" : "row"}
      height="100vh"
      width="100%"
      alignItems="center"
      justifyContent="center"
      padding={isMobile ? "10px" : "0"}
      position="relative"
    >
      {/* Company Logo (Fixed at Top Left) */}
      {/* <Box  top={20} left={20}>
        <img src={companyLogo} alt="Company Logo" style={{ height: "50px", }} />
      </Box> */}

      {/* Login Form */}
      <Box
        width={isMobile ? "90%" : isTablet ? "50%" : "35%"}
        maxWidth="400px"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        margin="auto"
        padding={isMobile ? "20px" : "40px"}
      >
        {/* Title */}
        <img src={companyLogo} alt="Company Logo" style={{ height: "50px", alignItems: 'center', }} />
        <Box textAlign="center" mb={3}>
          <Box sx={{ fontSize: 24, fontWeight: 700, color: "#5D3FD3", paddingBottom: 3, paddingTop: 3 }}>Conversation Analysis and Customer Experience Scoring Tool </Box>
          <Box sx={{ fontSize: 14, fontWeight: 600, color: "#0E3169", mt: 1 }}>
            Login to your account
          </Box>
        </Box>

        {/* Username Input */}
        <Box width="100%" marginTop={2}>
          <Box sx={{ fontSize: 15, fontWeight: 500, color: "#8F8F8F", mb: 0.5 }}>Username</Box>
          <TextField
            fullWidth
            margin="dense"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                borderColor: "#E6E4E6",
                height: "42px",
                fontSize: "14px",
                color: "#4F2580",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4F2580", // Hover color
                },
              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Person style={{ color: "grey" }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Password Input */}
        <Box width="100%" marginTop={2}>
          <Box sx={{ fontSize: 15, fontWeight: 500, color: "#8F8F8F", mb: 0.5 }}>Password</Box>
          <TextField
            fullWidth
            margin="dense"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                borderColor: "#E6E4E6",
                height: "42px",
                paddingRight: "10px",
                fontSize: "14px",
                color: "#4F2580",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#4F2580", // Hover color
                },



              },
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <VisibilityOff style={{ color: "grey" }} />
                    ) : (
                      <Visibility style={{ color: "grey" }} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          {/* <text style={{fontSize:20,fontWeight:400,color:'#8F8F8F'}}>{message}</text> */}
          {message && <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ErrorOutlineIcon style={{ color: "#D32F2F", fontSize: 20 }} />
            <Typography style={{ fontSize: 16, fontWeight: 400, color: "#D32F2F" }}>
              Invalid Credentials
            </Typography>
          </div>
          }
        </Box>

        {/* Remember Me Checkbox */}
        {/* <Box width="100%" display="flex" justifyContent="flex-start" marginTop={1}>
  <FormControlLabel
    control={<Checkbox sx={{ color: "#4F2580",borderColor:"#E6E4E6", "&.Mui-checked": { color: "#4F2580" } }} />}
    label="Remember Me"
    sx={{ color: "#4F2580", fontWeight: 400, fontSize:12 }} 
  />
</Box> */}

        {/* Login Button */}
        <Button
          className="custom-button"
          variant="contained"
          onClick={handleLogin}
          sx={{
            mt: 4,
            width: "100%",
            height: 47,
            backgroundColor: "#4F2580",
            borderRadius: "8px",
            fontSize: 14,
            fontWeight: 600,

          }}
        >
          LOGIN
        </Button>

      </Box>

      {/* Right Side Background Image */}
      {!isMobile && (
        <Box
          width={isTablet ? "50%" : "65%"}
          height="100%"
          sx={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}
    </Box>
  );
};

export default LoginPage;
