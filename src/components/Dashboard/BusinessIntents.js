import React, { useEffect, useState } from "react";
import './ConverationIntents.css'; // Import CSS
import { Card, Typography, Tooltip, Grid } from "@mui/material";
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
} from "recharts";
import { useNavigate } from "react-router-dom";
import dayjs from 'dayjs';



// individual bar colors
const barColors = ["#968BB3", "#03A9F4", "#605192", "#27BBE2", "#BAB2D0"];
const getRandomColor = () => {
  return barColors[Math.floor(Math.random() * barColors.length)];
};

const BusinessIntents = ({ data ,fromDate, toDate }) => {
  console.log(data);
  const navigate = useNavigate();
  const [dataIntent, setDataIntent] = useState([]);
  const [dataIntentLength, setDataIntentArray] = useState(0)
     const token = localStorage.getItem("access_token");

  useEffect(() => {
    if (Array.isArray(data.business_intent)) {
      const intentsArray = data.business_intent.map((item) => ({
        name: item.intent.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()), // Format nicely
        originalValue:item.intent,
        value: item.intent_count,
        color: barColors[Math.floor(Math.random() * barColors.length)],
      }));
      console.log(intentsArray);
      setDataIntentArray(intentsArray.length)
      setDataIntent(intentsArray);
    }
  }, [data]);
  const handleClick = (entry) => {
    console.log('clicked', entry);
   
    // const fromDate = localStorage.getItem('startDate');
    // const toDate = localStorage.getItem('endDate');
    // const toDateString = dayjs(toDate);
    // const fromDateString = toDateString.subtract(7, "day");
    //   const fromDate = fromDateString.format('MM/DD/YYYY') + " 00:00";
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

    fetch(`https://sincera-prod.amelia.com/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDateString}&end_date=${toDateString}&page=${pageData}&page_size=${rowsPerPage}&filter_column_name=custom_intent_initiated&filter_column_value=${entry.originalValue}`, requestOptions)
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

          navigate('/conversationTable', { state: { message: result.results, action: "filter",filterValue: entry.name , count:entry.value,fromDate: fromDateString ,toDate:toDateString, entry:entry.originalValue,filterColumn:"custom_intent_initiated"} });

        }

      })
      .catch((error) => console.error(error))
      .finally(() => {
      });
    // navigate('/conversationTable', { state: { message: Avg.results , action: "filter",filterValue: entry.name } });
  }
  const CustomTooltip = ({ payload }) => {
    console.log('payload', payload);

    if (dataIntent.length > 0 && payload.length > 0) {
      console.log('payload', payload);
      const { name, value } = payload[0].payload; // Extract values dynamically

      return (
        <div style={{ background: "#968BB3", padding: "10px 16px", borderRadius: "5px" }}>

          {/* <p style={{ color: "#fff", margin: "0" }}>{`Msg_id : ${message_id}`}</p> */}
          <p style={{ color: "#fff", margin: "0" }}>{`Sentiment : ${name}`}</p>
          <p style={{ color: "#fff", margin: "0" }}>{`Message : ${value}`}</p>

        </div>
      );
    }
    return null;
  };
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
    <Card className="card">
      <Typography variant="h6" gutterBottom className="card-title">
        Business Intents
      </Typography>
      {dataIntent.length > 0 ? (
        <div style={{ overflowX: "auto", width: "100%",height:"110%" }}>
    <div style={{ width: `${dataIntent.length * 100}px`, minWidth: "600px", height: "300px" }}>
        <ResponsiveContainer className="chart-container" >
          <BarChart
            data={dataIntent}
            barSize={20} // Reduced bar width
            margin={{ top: 20, right: 50, left: 50, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey ="name" interval={0} tick={{ fontSize: 12 }}  angle={-45} textAnchor="end" height={60}>
           
            </XAxis>


            <YAxis>
              <Label
                value="Intent Count"
                angle={-90} // Keep vertical rotation
                position="insideLeft" // Inside the Y-axis
                dx={-20} // Moves the text left or right (negative = left, positive = right)
                dy={93} // Moves the text downward
                className="y-axis-label"
              />
            </YAxis>

            <Tooltip />
            {/* <Tooltip content={<CustomTooltip />} /> */}

            {/* Bars with Individual Colors */}
            <Bar dataKey="value" >
              {dataIntent.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} onClick={() => handleClick(entry)} cursor="pointer" />
              ))}
              <LabelList dataKey="value" position="top" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        </div>
        </div>
      ) : (
        <Typography variant="body1" align="center" style={{ margin: '20px 0' }}>
          No business intents found.
        </Typography>
      )}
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
        </Grid>
        <Grid item>
          <div className="info-box">
            <Typography variant="h6" className="intent-types">
              {dataIntentLength}
            </Typography>
            <Typography variant="body2" className="total-conversations-text">
              Intent Types
            </Typography>
          </div>
        </Grid>
      </Grid> */}
    </Card>
  );
};

export default BusinessIntents;