import React,{useEffect,useState} from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { PieChart, Pie, Cell } from "recharts";
import "./ResolutionRate.css"
 import { useNavigate } from "react-router-dom";

// const dataValue = [
//   { name: "Yes", value: 1400, color: "#5D3FD3" },
//   { name: "No", value: 1400, color: "#27B3C5" },
//   { name: "Partial", value: 3980, color: "#C5B3D9" },
// ];
 
// const totalMessages = data.reduce((acc, item) => acc + item.value, 0);
 
const DonutChart = ({data, Avg,fromDate, toDate}) => {
    const navigate = useNavigate();
const token = localStorage.getItem("access_token");

  const [dataValue, setDataValue] = useState([
    { name: "Yes", value: 0, color: "#5D3FD3" ,original:'Y'},
    { name: "No", value: 0, color: "#27B3C5",original:'N' },
    { name: "Partial", value: 0, color: "#C5B3D9",original:'Partial' },
  ]);

  useEffect(() => {
    GetResolutionRate();
  }, [data]);

    const handleClick = (entry) => {
    console.log('clicked', entry);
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

    fetch(`https://ameliaapp.sincera.net/dev/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDateString}&end_date=${toDateString}&page=${pageData}&page_size=${rowsPerPage}&filter_column_name=Resolution&filter_column_value=${entry.original}`, requestOptions)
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

          navigate('/conversationTable', { state: { message: result.results, action: "Resolution",filterValue: entry.name , count:entry.value,fromDate: fromDateString ,toDate:toDateString, entry:entry.original,filterColumn:"Resolution"} });

        }

      })
      .catch((error) => console.error(error))
      .finally(() => {
      });
                // navigate('/conversationTable', { state: { message: result.results, action: "Resoltuion",filterValue: entry.name , count:entry.value,fromDate: fromDateString ,toDate:toDateString, entry:entry.name,filterColumn:"Resolution"} });

    // navigate('/conversationTable', { state: { message: Avg.results , action: "Resolution",filterValue: entry.name } });
  }
    const GetResolutionRate = () => {
      console.log(data);
      if (data?.resolution_rate) {
        setDataValue([
          { name: "Yes", value: data.resolution_rate.Y || 0, color: "#5D3FD3" ,original:'Y'},
          { name: "No", value: data.resolution_rate.N || 0, color: "#27B3C5" ,original:'N'},
          { name: "Partial", value: data.resolution_rate.Partial || 0, color: "#C5B3D9",original:'Partial' },
        ]);
      }
    }
  return (
    <Box
      // sx={{
      //   display: "flex",
      //   flexDirection: "column",
      //   alignItems: "center",
      //   borderRadius: "16px",
      //   paddingLeft:15,
      //   paddingRight:15,
      //   position: "relative",
      //   backgroundColor:'#a1a1a1'
       
      // }}
    >
      <Card className="resolutionCard">
        <CardContent>
          <Typography className="message-title">Resolution Rate</Typography>
 
          <Box sx={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Box sx={{ width: 150, height: 150 }}>
              <PieChart width={150} height={150}>
                <Pie
                  data={dataValue}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={70}
                  dataKey="value"
                  label={false} 
                  
                >
                  {dataValue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color}  onClick={() => handleClick(entry)} cursor="pointer"/>
                  ))}
                </Pie>
              </PieChart>
            </Box>
 
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {dataValue.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    whiteSpace: "nowrap",
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      backgroundColor: item.color,
                      borderRadius: "50%",
                    }}
                  />
                  <Typography  sx={{ fontWeight: "bold" }} className="labelValue">
                    {item.value.toLocaleString()}
                  </Typography>
                  <Typography sx={{ color: "#777", fontSize: "12px" }}>
                    {item.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </CardContent>
      </Card>
 
      {/* <Box
        sx={{
          width: "275px",
          height: "65px",
          position: "absolute",
          bottom: -25,
          left: "50%",
          transform: "translateX(-50%)",
          borderRadius: 3,
          boxShadow: 3,
          p: 2,
          textAlign: "center",
          zIndex: 1,
          background: "#fff",
        }}
      >
        <Typography
          sx={{ fontSize: "24px", fontWeight: "bold", color: "#5D3FD3" }}
        >
          {totalMessages.toLocaleString()}
        </Typography>
        <Typography sx={{ color: "#888", fontSize: "14px" }}>
          Total Messages
        </Typography>
      </Box> */}
    </Box>
  );
};
 
export default DonutChart;