import React, { useEffect, useState } from "react";
import './ConverationIntents.css'; // Import CSS
import { Card, Typography, Grid } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Label,
  LabelList,
  Cell,
  Tooltip
} from "recharts";
import IconButton from '@mui/material/IconButton';
import ExpandIcon from "@mui/icons-material/Fullscreen";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";


// individual bar colors
const barColors = ["#968BB3", "#03A9F4", "#605192", "#27BBE2", "#BAB2D0"];
const getRandomColor = () => {
  return barColors[Math.floor(Math.random() * barColors.length)];
};
const GroupedEscalationMetrics = ({ data ,fromDate, toDate}) => {
  const totalConversations = localStorage.getItem("totalConv")
  console.log(totalConversations);
  const navigate = useNavigate();
  const [dataIntent, setDataIntent]  = useState([]);
  const [dataIntentLength,setDataIntentArray] = useState(0)
const token = localStorage.getItem("access_token");
useEffect(() => { 
    console.log(data);
    if (data.grouped_escalation_metrics) {
       const intentsArray = data.grouped_escalation_metrics.map((item) => ({
      name: item.Escalation_Classification,
      value: item.Percentage_of_Total,
      color: barColors[Math.floor(Math.random() * barColors.length)],
    }));
      console.log(intentsArray);
      setDataIntentArray(intentsArray.length)
      setDataIntent(intentsArray);
    }
  }, [data]);


// const CustomTooltip = ({ active, payload }) => {
//   if (active && payload && payload.length) {
//     const { name, value } = payload[0].payload; // <-- guaranteed correct
//     return (
//       <div
//         className="custom-tooltip"
//         style={{
//           background: "#e41c1c",
//           fontWeight: 600,
//           letterSpacing: 0.5,
//           color: "#616163",
//           fontSize: 14,
//         }}
//       >
//         <p style={{ color: "#616163", margin: "0" }}>
//           <strong>Escalation:</strong> {name}
//         </p>
//         <p style={{ color: "#616163", margin: "0" }}>
//           <strong>Score:</strong> {value}
//         </p>
//       </div>
//     );
//   }
//   return null;
// };
 const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    // const escalationName = label.split('-');
    // const [ misunderstanding] = label.split('-');
    const { name, value } = payload[0].payload; // <-- guaranteed correct

    return (
      <div className="custom-tooltip" style={{ background: '#fff', fontWeight:600,letterSpacing:0.5,color: '#616163',fontSize:14}}>
        {/* <p style={{ color: "#616163", margin: "0" }}><strong>Frustration:</strong> {frustration}</p> */}
        <p style={{ color: "#616163", margin: "0" }}><strong>Escalation:</strong> {name}</p>

        <p style={{ color: "#616163", margin: "0" }}><strong>Score:</strong> {value} %</p>
      </div>
    );
  }

  return null;
};

//   const handleClick = (entry) => {
//     console.log('clicked', entry);
//     navigate('/conversationTable', { state: { message: Avg.results , action: "ConversationIntent",filterValue: entry.name } });
//   }
   const handleClick = (entry) => {
    console.log('clicked', entry);
        
        // const fromDate = localStorage.getItem('startDate');
        const toDateString = toDate.format('YYYY-MM-DD') + " 23:59";
const fromDateString = fromDate.format('YYYY-MM-DD') + " 00:00";
        const requestOptions = {
          method: "GET",
          headers: {
            "x-token": token,
            Accept: "application/json"
          },
        };
    let pageData = localStorage.getItem('currentpageNumber');
    let rowsPerPage = localStorage.getItem('rowsperpage');
        fetch(`https://ameliaapp.sincera.net/dev/api/${entry.name}/get-grouped-escalation-reason-metrics?start_date=${fromDateString}&end_date=${toDateString}`, requestOptions)
          .then((response) => {
                if(response.status === 401) {
                      localStorage.clear();  // Clears all stored data
        sessionStorage.clear(); // Clears session storage (optional);
          localStorage.removeItem("access_token");

        navigate("/login"); 
                }
               return response.json()})
          .then((result) => {
            console.log('result1', result);
            if (result.grouped_escalation_metrics.length>0) {
              // setIsNavigating(false);
    
              navigate('/groupedEscalationMetricsExpandView',{ state: { data:result.grouped_escalation_metrics, fromDate: fromDateString ,toDate:toDateString,page:'Sub'} });
    
            }
    
          })
          .catch((error) => console.error(error))
          .finally(() => {
          });
    // navigate('/conversationTable', { state: { message: Avg.results , action: "GroupedEscalation",filterValue: entry.name } });
  }
  const GetIntentDetails = () => {
    if (data.intent_distribution !== undefined) {
      setDataIntent((prevStats) =>
        prevStats.map((item) => ({
          ...item,
          value: data.intent_distribution[item.labelName] ?? item.value, 
          color: getRandomColor(),// Update if key exists, else keep old value
        }))
      );
    }

  }

   const navigateToExpandPage = () => {
    window.scroll(0, 0);
    const toDateString = toDate.format('YYYY-MM-DD') + " 23:59";
 const fromDateString = fromDate.format('YYYY-MM-DD') + " 00:00";
     navigate('/groupedEscalationMetricsExpandView', { state: { data:dataIntent , fromDate: fromDateString ,toDate:toDateString,page:'Full'} });
             }
  return (
    <Card className="card" >
      <div className="header">
      <Typography variant="h6" gutterBottom className="card-title">
Grouped Escalation Metrics      </Typography>
 <IconButton onClick={navigateToExpandPage}>
                      <ExpandIcon sx={{ color: "#7D6DB1" }} />
                    </IconButton>
                    </div>
       <div style={{ overflowX: "auto", width: "100%" }}>
    <div style={{ width: `${dataIntent.length * 100}px`, minWidth: "650px", height: "300px" }}>
        <ResponsiveContainer className="chart-container">
  <BarChart
    layout="vertical"
    data={dataIntent}
    barSize={20}
    barCategoryGap="20%"
    margin={{ top: 20, right: 50, left: 50, bottom: 20 }}
  >
    <CartesianGrid strokeDasharray="3 3" />

    {/* YAxis now becomes the category axis */}
    <YAxis
      type="category"
      dataKey="name"
      tick={{ fontSize: 12 }}
      width={120}
    />

    {/* XAxis for the value */}
    <XAxis type="number" />

    <Tooltip content={<CustomTooltip />}   cursor={true}
/>

    <Bar dataKey="value">
      {dataIntent.map((entry, index) => (
        <Cell
          key={`cell-${index}`}
          fill={barColors[index]}
          onClick={() => handleClick(entry)}
          cursor="pointer"
        />
      ))}
      <LabelList dataKey="value" position="right" formatter={(value) => `${value}%`}/>
    </Bar>
  </BarChart>
</ResponsiveContainer>
<Typography
  variant="caption"
  sx={{
    display: "block",
    mt: "60px",
    ml: "50px",
    color: "#6B6B6B",
    fontSize: "15px"
  }}
>
  * Percentages shown are out of total conversations
</Typography>

      {/* <ResponsiveContainer className="chart-container" >
        <BarChart
          data={dataIntent}
          barSize={20} // Reduced bar width
          margin={{ top: 20, right: 50, left: 10, bottom: 50 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" interval={0} tick={{ fontSize: 12 }} > */}
            {/* <Label
              value=""
              
              offset={-10}
              position="insideBottom"
            /> */}
          {/* </XAxis>


          <YAxis>
            <Label
              value=""
              angle={-90} // Keep vertical rotation
              position="insideLeft" // Inside the Y-axis
              dx={-20} // Moves the text left or right (negative = left, positive = right)
              dy={93} // Moves the text downward
              className="y-axis-label"
            />
          </YAxis>
          <Tooltip content={<CustomTooltip />} /> */}
          {/* Bars with Individual Colors */}
          {/* <Bar dataKey="value">
            {dataIntent.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={barColors[index]} onClick={() => handleClick(entry)} cursor="pointer"/>
            ))}
            <LabelList dataKey="value" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer> */}
</div>
</div>
      {/* Bottom section for Total Conversations & Intent Types */}
      {/* <Grid container spacing={2} mt={2} justifyContent="space-between">
        <Grid item>
          <div className="info-box">
            <Typography variant="h6" className="total-conversations">
              {totalConversations}
            </Typography>
            <Typography variant="body2" className="total-conversations-text">
              Total Conversations
            </Typography>
          </div> */}
        {/* </Grid> */}
        {/* <Grid item>
          <div className="info-box">
            <Typography variant="h6" className="intent-types">
              {dataIntentLength}
            </Typography>
            <Typography variant="body2" className="total-conversations-text">
              Intent Types
            </Typography>
          </div>
        </Grid> */}
      {/* </Grid> */}
    </Card>
  );
};

export default GroupedEscalationMetrics;