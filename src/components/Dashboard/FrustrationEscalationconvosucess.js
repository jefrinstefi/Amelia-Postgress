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
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";


// individual bar colors
const barColors = ["#968BB3", "#03A9F4", "#605192", "#27BBE2", "#BAB2D0"];
const getRandomColor = () => {
  return barColors[Math.floor(Math.random() * barColors.length)];
};
const FrustrationEscalationconvosucess = ({ data ,fromDate, toDate}) => {
  const totalConversations = localStorage.getItem("totalConv")
  console.log(totalConversations);
  const navigate = useNavigate();
  const [dataIntent, setDataIntent]  = useState([]);
  const [dataIntentLength,setDataIntentArray] = useState(0)
const token = localStorage.getItem("access_token");

  useEffect(() => { 
    console.log(data);
    if (data.frustration_escalation_convoSuccess_count_metrics) {
       const intentsArray = data.frustration_escalation_convoSuccess_count_metrics.map((item) => ({
                originalValue:item.Frustration_Escalation_ConvoSuccess_metrics,

      name: item.Frustration_Escalation_ConvoSuccess_metrics,
      value: item.ConversationCount,
      color: barColors[Math.floor(Math.random() * barColors.length)],
    }));
      console.log(intentsArray);
      setDataIntentArray(intentsArray.length)
      setDataIntent(intentsArray);
    }
  }, [data]);

  const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const [frustration, escalation, success] = label.split('-');

    // const [misunderstanding, resolution] = label.split('-');
    const count = payload[0].value;

    return (
      <div className="custom-tooltip" style={{ background: '#fff', fontWeight:600,letterSpacing:0.5,color: '#616163',fontSize:14}}>
        <p style={{ color: "#616163", margin: "0" }}><strong>Frustration:</strong> {frustration}</p>
        <p style={{ color: "#616163", margin: "0" }}><strong>Escalation:</strong> {escalation}</p>
                <p style={{ color: "#616163", margin: "0" }}><strong>Success:</strong> {success}</p>

        <p style={{ color: "#616163", margin: "0" }}><strong>Count:</strong> {count}</p>
      </div>
    );
  }

  return null;
};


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

    fetch(`https://ameliaapp.sincera.net/dev/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDateString}&end_date=${toDateString}&page=${pageData}&page_size=${rowsPerPage}&filter_column_name=Frustration_Escalation_ConvoSuccess_metrics&filter_column_value=${entry.name}`, requestOptions)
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

          navigate('/conversationTable', { state: { message: result.results, action: "FrustrationEscalationSuccess", filterValue: entry.name , count:entry.value,fromDate: fromDateString ,toDate:toDateString, entry:entry.name,filterColumn:"Frustration_Escalation_ConvoSuccess_metrics"} });

        }

      })
      .catch((error) => console.error(error))
      .finally(() => {
      });
    // navigate('/conversationTable', { state: { message: Avg.results , action: "FrustrationEscalationSuccess",filterValue: entry.name } });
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
Frustration Escalation Success Metrics      </Typography>
       <div style={{ overflowX: "auto", width: "100%" }}>
    <div style={{ width: `${dataIntent.length * 100}px`, minWidth: "650px", height: "300px" }}>
      <ResponsiveContainer className="chart-container" >
        <BarChart
          data={dataIntent}
          barSize={20} // Reduced bar width
          margin={{ top: 20, right: 50, left: 10, bottom: 50 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" interval={0} tick={{ fontSize: 12 }} >
            {/* <Label
              value=""
              
              offset={-10}
              position="insideBottom"
            /> */}
          </XAxis>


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
          <Tooltip content={<CustomTooltip />} />
          {/* Bars with Individual Colors */}
          <Bar dataKey="value">
            {dataIntent.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={barColors[index]} onClick={() => handleClick(entry)} cursor="pointer"/>
            ))}
            <LabelList dataKey="value" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
</div>
</div>
      {/* Bottom section for Total Conversations & Intent Types */}
      <Grid container spacing={2} mt={2} justifyContent="space-between">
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
      </Grid>
    </Card>
  );
};

export default FrustrationEscalationconvosucess;