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
  Tooltip,
  Rectangle
} from "recharts";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
          // import { Bar, Cell, LabelList, Rectangle } from "recharts";


// individual bar colors
const barColors = ["#968BB3", "#03A9F4", "#605192", "#27BBE2", "#BAB2D0"];
const getRandomColor = () => {
  return barColors[Math.floor(Math.random() * barColors.length)];
};
const GroupedMisunderstandingMetrics = ({ data , fromDate, toDate}) => {
  const totalConversations = localStorage.getItem("totalConv")
  console.log(totalConversations);
  const navigate = useNavigate();
  const [dataIntent, setDataIntent]  = useState([]);
  const [dataIntentLength,setDataIntentArray] = useState(0)
const token = localStorage.getItem("access_token");

  useEffect(() => { 
    console.log(data);
    if (data.grouped_misunderstanding_metrics) {
       const intentsArray = data.grouped_misunderstanding_metrics.map((item) => ({
      name: item.Misunderstanding_Classification,
      value: item.Misunderstanding_Count,
      color: barColors[Math.floor(Math.random() * barColors.length)],
    }));
      console.log(intentsArray);
      setDataIntentArray(intentsArray.length)
      setDataIntent(intentsArray);
    }
  }, [data]);

  const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    // const escalationName = label.split('-');
    // const [ misunderstanding] = label.split('-');
console.log(label,payload)
    // // const [misunderstanding, resolution] = label.split('-');
    // const count = payload[0].value;
      const data = payload[0].payload; // entire data point
    const misunderstanding = label;
    const count = payload[0].value;

    return (
      <div className="custom-tooltip" style={{ background: '#fff', fontWeight:600,letterSpacing:0.5,color: '#616163',fontSize:14}}>
        {/* <p style={{ color: "#616163", margin: "0" }}><strong>Frustration:</strong> {frustration}</p> */}
        <p style={{ color: "#616163", margin: "0" }}><strong>Misunderstanding:</strong> {misunderstanding}</p>

        <p style={{ color: "#616163", margin: "0" }}><strong>Score:</strong> {count}</p>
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
            fetch(`https://ameliaapp.sincera.net/dev/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDateString}&end_date=${toDateString}&page=${pageData}&page_size=${rowsPerPage}&filter_column_name=Misunderstanding_Classification&filter_column_value=${entry.name}`, requestOptions)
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
                if (result.status === 'success' && result.results.length>0) {
                  // setIsNavigating(false);
        
                  navigate('/conversationTable', { state: { message: result.results,  action: "GroupedMisunderstanding",filterValue: entry.name, count:entry.value,fromDate: fromDateString ,toDate:toDateString, entry:entry.name,filterColumn:"Misunderstanding_Classification" } });
        
                }
        
              })
              .catch((error) => console.error(error))
              .finally(() => {
              });
    // navigate('/conversationTable', { state: { message: Avg.results , action: "GroupedMisunderstanding",filterValue: entry.name } });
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
  return (
    <Card className="card" >
      <Typography variant="h6" gutterBottom className="card-title">
Grouped Misunderstanding Metrics      </Typography>
       <div style={{ overflowX: "auto", width: "100%" }}>
    <div style={{ width: `${dataIntent.length * 100}px`, minWidth: "650px", height: "300px" }}>
       <ResponsiveContainer className="chart-container">
        <BarChart
          layout="vertical"
          data={dataIntent}
          barSize={10}
          barCategoryGap="60%" // space between categories
      barGap={50}
          margin={{ top: 0, right: 50, left: 60, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray=" 1 1" />
      
          {/* YAxis now becomes the category axis */}
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fontSize: 12 }}
            width={120}
          />
      
          {/* XAxis for the value */}
          <XAxis type="number" />
      
          <Tooltip content={<CustomTooltip />} cursor={true} />
      
          {/* <Bar dataKey="value">
            {dataIntent.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={barColors[index]}
                onClick={() => handleClick(entry)}
                cursor="pointer"
              />
              // <Rectangle height={height - 10}/>
            ))}
            <LabelList dataKey="value" position="right" />
          </Bar> */}

<Bar 
  dataKey="value"
  // activeBar={(props) => {
  //   const { x, y, width, height, fill } = props;

    // shrink the highlight rectangle
    // return (
    //   // <Rectangle
    //   //               // push inside from top
    //   //   width={width - 6}      // reduce width
    //   //   height={height - 6}    // reduce height
    //   //   fill="rgba(128,128,128,0.3)" // grey semi-transparent
    //   //   radius={4}             // rounded corners (optional)
    //   // />
    // );
  // }}
>
  {dataIntent.map((entry, index) => (
    <Cell
      key={`cell-${index}`}
      fill={barColors[index]}
      onClick={() => handleClick(entry)}
      cursor="pointer"
    />
  ))}
  <LabelList dataKey="value" position="right" />
</Bar>

        </BarChart>
      </ResponsiveContainer>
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
          </div>
        </Grid> */}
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

export default GroupedMisunderstandingMetrics;