import React , {useState, useEffect}from "react";
import { Card, CardContent, Typography, Box, LinearProgress } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
 import { ButtonBase } from "@mui/material";
 import { useNavigate } from "react-router-dom";

// import CircleIcon from '@mui/icons-material/Circle';
const SuccessRateCard = ({ data ,fromDate, toDate}) => {
  const [successPercentage, setSuccessPercentage] = useState(0);
  const [failurePercentage, setFailurePercentage] = useState(0);
  const [totalChats, setTotalChats] = useState(0);
  const navigate = useNavigate();
const token = localStorage.getItem("access_token");

  useEffect(() => {
    console.log(data)
    if(data?.success_rate) {
    if (data?.success_rate && data.success_rate.Y !== undefined && data.success_rate.N !== undefined) {
      const total = data.success_rate.Y + data.success_rate.N;
      setTotalChats(total); 
console.log(total);
      setSuccessPercentage(total > 0 ? Math.round((data.success_rate.Y / total) * 100) : 0);
      console.log(successPercentage)
      setFailurePercentage(total > 0 ? 100 - Math.round((data.success_rate.Y / total) * 100) : 0);
    }
  }
  }, [data]);
   const handleClick = (entry) => {
    console.log('clicked', entry);
    let countValue = '';
    if(entry === 'Y') {
countValue = data.success_rate.Y
    } else {
      countValue = data.success_rate.N

    }
    const toDateString = toDate.format('YYYY-MM-DD') + " 23:59";
const fromDateString = fromDate.format('YYYY-MM-DD') + " 00:00";
        

    const requestOptions = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-token": token
      },
    };
    let pageData = localStorage.getItem('currentpageNumber');
    let rowsPerPage = localStorage.getItem('rowsperpage');

    fetch(`https://ameliaapp.sincera.net/dev/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDateString}&end_date=${toDateString}&page=${pageData}&page_size=${rowsPerPage}&filter_column_name=Conversation_Successful&filter_column_value=${entry}`, requestOptions)
      .then((response) =>{
                if(response.status === 401) {
                      localStorage.clear();  // Clears all stored data
        sessionStorage.clear(); // Clears session storage (optional);
          localStorage.removeItem("access_token");

        navigate("/login"); 
                }
               return response.json()})
      .then((result) => {
        console.log('result1', result);
        if (result.status === 'success' && result.results.length>0) {
          // setIsNavigating(false);

          navigate('/conversationTable', { state: { message: result.results, action: "Conversation_Successful",filterValue: entry , count:countValue,fromDate: fromDateString ,toDate:toDateString, entry:entry,filterColumn:"Conversation_Successful"} });

        }

      })
      .catch((error) => console.error(error))
      .finally(() => {
      });
    // navigate('/conversationTable', { state: { message: Avg.results , action: "SuccessRate",filterValue: entry } });
  }
  return (
    <Card sx={{ 
      // width: 300,
      height:246,
     borderRadius: "12px",
      // padding:'15px',
       border: '1px solid #c5c4ca ',
     boxShadow: '0px 4px 4px 0px #00000040', }}>
      <CardContent>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle1" 
           style={{ 
        fontWeight:600,
    fontSize:14,
    letterSpacing:0.5,
    color: '#616163',
    fontFamily: "Instrument Sans,sans-serif",
  }}>
            Success Rate
          </Typography>
          <Typography variant="body2" color="primary" fontWeight={600}>
            {/* Avg <span style={{ color: "#6937C6" }}>6.3</span> */}
          </Typography>
        </Box>
 
        {/* Progress Bar */}
        {/* <Box
  onClick={() => handleClick("SuccessRate")}
  sx={{ cursor: "pointer" }}
>
        <LinearProgress
          variant="determinate"
          value={successPercentage} // Success percentage
          sx={{
            height: 8,
            borderRadius: 5,
            my: 1.5,
            backgroundColor: "#46C5E0",
            "& .MuiLinearProgress-bar": {
              backgroundColor: "#6937C6",
            },
          }}
        />
 </Box> */}

 <Box
  display="flex"
  width="100%"
  height={8}
  borderRadius={5}
  overflow="hidden"
  sx={{ my: 1.5 }}
>
  {/* Filled portion (Success) */}
  <Box
    flex={`0 0 ${successPercentage}%`}
    sx={{
      backgroundColor: "#6937C6",
      cursor: "pointer",
      transition: "flex 0.3s ease",
    }}
    onClick={() => handleClick("Y")} // Y for successful
  />

  {/* Unfilled portion (Failure) */}
  <Box
    flex={`0 0 ${100 - successPercentage}%`}
    sx={{
      backgroundColor: "#46C5E0",
      cursor: "pointer",
      transition: "flex 0.3s ease",
    }}
    onClick={() => handleClick("N")} // N for not successful
  />
</Box>

        {/* Success & Failure Details */}
        <Box mt={5}>
          {/* Successful Chats */}
           <ButtonBase
    
    sx={{ width: '100%', textAlign: 'left', borderRadius: 2, display: 'block' }}
  ></ButtonBase>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center">
              <CircleIcon sx={{ color: "#6937C6", fontSize: 12, mr: 1 }} />
              <Typography fontSize="0.85rem">Chat Successful</Typography>
            </Box>
            <Typography fontSize="0.9rem" fontWeight={600}>
            {successPercentage}%
            </Typography>
          </Box>
          <Typography fontSize="1.2rem" fontWeight={700} color="#6937C6">
          {data?.success_rate.Y ?? 0}
          </Typography>
 
          {/* Unsuccessful Chats */}
          <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
            <Box display="flex" alignItems="center">
              <CircleIcon sx={{ color: "#46C5E0", fontSize: 12, mr: 1 }} />
              <Typography fontSize="0.85rem">Chat Not Successful</Typography>
            </Box>
            <Typography fontSize="0.9rem" fontWeight={600}>
            {failurePercentage}%
            </Typography>
          </Box>
          <Typography fontSize="1.2rem" fontWeight={700} color="#46C5E0">
          {data?.success_rate.N ?? 0}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
 
export default SuccessRateCard;