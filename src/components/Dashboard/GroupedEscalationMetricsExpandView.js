import React, { useEffect, useState ,useRef} from "react";
import './ConverationIntents.css'; // Import CSS
import { Card, Typography, Grid } from "@mui/material";
import {
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  IconButton,
  TablePagination,
  Box,
  useMediaQuery,
  Button,
  Breadcrumbs,
  TableSortLabel, CircularProgress, Backdrop
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Label,
  LabelList,
  Cell
} from "recharts";
import { Link, useLocation, useNavigate } from "react-router-dom";
import companyLogo from "../../assets/logo 1.png"; // Company logo
import Acouser from "../../assets/Account circle.png";
import dayjs from "dayjs";

const sampleData = [
  { name: "Escalation Name1", value: 4 },
  { name: "Escalation Name2", value: 3 },
  { name: "Escalation Name3", value: 2 },
  { name: "Escalation Name4", value: 1 }
];  

// individual bar colors
const barColors = ["#968BB3", "#03A9F4", "#605192", "#27BBE2", "#BAB2D0"];
const getRandomColor = () => {
  return barColors[Math.floor(Math.random() * barColors.length)];
};
const GroupedEscalationMetricsExpandView = () => {
 const token = localStorage.getItem("access_token");

  const tableRef = useRef(null);
  const isMobile = useMediaQuery("(max-width: 600px)");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
  const [isNavigating, setIsNavigating] = useState(false);
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("username")
  console.log(storedUser);
  const location = useLocation();
  console.log('location',location)
  const PageView = location.state.page;
  const message = location.state.data;
  const [dataIntent, setDataIntent]  = useState([]);
//   const dataIntent = location?.dataIntent || []
  console.log('data',message);
  const fromDate = location.state?.fromDate ;
 const toDate = location.state?.toDate;
useEffect(() => { 
    console.log(message);
    if(PageView === 'Full') {
const intentsArray = message.map((item) => ({
      name: item.name,
      value: item.value,
      color: barColors[Math.floor(Math.random() * barColors.length)],
    }));
          setDataIntent(intentsArray);

    } else {
if (message) {
       const intentsArray = message.map((item) => ({
      name: item.Escalation_Trigger,
      value: item.Percentage_of_Total,
      color: barColors[Math.floor(Math.random() * barColors.length)],
      count:item.Escalation_Reason_Count
    }));
      console.log(intentsArray);
    //   setDataIntentArray(intentsArray.length)
      setDataIntent(intentsArray);
    }
    }
    
  }, [message]);
    const handleLogout = () => {
    console.log('data')
    localStorage.clear();  // Clears all stored data
    sessionStorage.clear(); // Clears session storage (optional);
      localStorage.removeItem("access_token");

    navigate("/login");
    // Redirect to login page (update path as needed)
  };
   const handleClick = (entry) => {
    console.log('clicked', entry);
       console.log(fromDate,toDate);
       if(PageView === 'Full') {
//   const toDateString = toDate.format('YYYY-MM-DD') + " 23:59";
// const fromDateString = fromDate.format('YYYY-MM-DD') + " 00:00";
        const requestOptions = {
          method: "GET",
          headers: {
            "x-token": token,
            Accept: "application/json"
          },
        };
    let pageData = localStorage.getItem('currentpageNumber');
    let rowsPerPage = localStorage.getItem('rowsperpage');
        fetch(`https://ameliaapp.sincera.net/dev/api/${entry.name}/get-grouped-escalation-reason-metrics?start_date=${fromDate}&end_date=${toDate}`, requestOptions)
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
    
              navigate('/groupedEscalationMetricsExpandView',{ state: { data:result.grouped_escalation_metrics, fromDate: fromDate ,toDate:toDate,page:'Sub'} });
    
            }
    
          })
          .catch((error) => console.error(error))
          .finally(() => {
          });
       }else {
    const requestOptions = {
              method: "GET",
              headers: {
                "x-token": token,
                Accept: "application/json"
              },
            };
        let pageData = localStorage.getItem('currentpageNumber');
    let rowsPerPage = localStorage.getItem('rowsperpage');
            fetch(`https://ameliaapp.sincera.net/dev/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDate}&end_date=${toDate}&page=${pageData}&page_size=${rowsPerPage}&filter_column_name=Escalation_Reason_Metrics&filter_column_value=${entry.name}`, requestOptions)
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
        
navigate('/conversationTable', { state: { message: result.results,  action: "GroupedEscalationView",filterValue: entry.name , count:entry.count,fromDate: fromDate ,toDate:toDate, entry:entry.name,filterColumn:"Escalation_Reason_Metrics" ,from: "expandView", dashboardData: message} });        
                }
        
              })
              .catch((error) => console.error(error))
              .finally(() => {
              });
       }
        
    // navigate('/conversationTable', { state: { message: Avg.results , action: "GroupedMisunderstanding",filterValue: entry.name } });
  }

  return (

    <div>
      <Box sx={{ backgroundColor: '#ffffff', padding: 2.5, boxShadow: '0px 4px 4px 0px #00000050', position: 'sticky', top: 0, zIndex: 1 }}>
        <header className="headmain" >
          <div>
            <img src={companyLogo} alt="Company Logo" style={{}} />
          </div>
          <div>
            <text className='comname hide-on-small'>
              Conversation Analysis and Customer Experience Scoring Tool
            </text>
          </div>
          <div className="userbox" >
            <img src={Acouser} alt="user" />
            <div>
              {/* <h6 style={{border:'none',fontSize:10,fontWeight:400,color:'#2C2C2C'}}>Manager</h6> */}
              <select className="dropdowncs" onChange={(e) => {
                if (e.target.value === "Logout") {
                  handleLogout();
                }
              }}>
                <option value="">{storedUser} </option>
                <option value="Logout">Logout</option>
                {/* <option value="option2">Option 2</option> */}
              </select>
            </div>
          </div>
        </header>
      </Box>
      <Box sx={{ backgroundColor: '#F5F4F9', padding: 3 }}>
        <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center' }}>
          <text className='comname1 hide-on-big' >
            Conversation Analysis and Customer Experience Scoring Tool
          </text>
        </div>

        <Box sx={{ margin: 3 }}>
          <div role="presentation"  onClick={() => {
    const start = localStorage.getItem("start");
    const end = localStorage.getItem("end");

    if (start  && end) {
      navigate("/dashboard", { state: { triggerFetch: true } });
    } else {
      navigate("/dashboard", { state: { triggerFetch: false } });
    }
  }}>
            <Breadcrumbs aria-label="breadcrumb">
              <Link style={{ color: "#737277", textDecoration: 'none' }} href="/dashboard">
                Dashboard
              </Link>

              <Typography sx={{ color: '#4f2580' }}>Grouped Escalation Metrics Expanded View</Typography>
            </Breadcrumbs>
          </div>
        </Box>
<Box sx={{ margin: 3 }}>
 <Card className="card">
      <div className="header">
      <Typography variant="h6" gutterBottom className="card-title">
Grouped Escalation Metrics     
 </Typography>
        </div>
       {/* <div style={{ overflowX: "auto", width: "100%" }}>
    <div style={{ width: `${dataIntent.length * 100}px`, minWidth: "100%", height: "300px" }}> */}
        <ResponsiveContainer className="chart-container-expanded">
  <BarChart
    layout="vertical"
    data={dataIntent}
    barSize={20}
    barCategoryGap="30%"
    margin={{ top:0, right: 50, left: 20, bottom: 30 }}
  >
    <CartesianGrid strokeDasharray="3 3" />

    {/* YAxis now becomes the category axis */}
    <YAxis
      type="category"
      dataKey="name"
      tick={{ fontSize: 14 }}
      width={200}
    />

    {/* XAxis for the value */}
    <XAxis type="number" />

    <Tooltip    cursor={{ fill: 'transparent' }}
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

    
    </Card>
        </Box>
      </Box>
      
    </div>
  );
}
export default GroupedEscalationMetricsExpandView;