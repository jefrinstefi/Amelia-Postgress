
import { Box, Button, CircularProgress, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import companyLogo from "../../assets/logo 1.png";
import Acouser from "../../assets/Account circle.png";
import DateRangeIcon from '@mui/icons-material/DateRange';
import Grid from '@mui/material/Grid';
import './Dashboard.css'
import Dashscreen from './ConversationsSessions'
import Messages from './Messages'
import SuccessRateCard from './SuccessRate';
import ResolutionRateCard from './ResolutionRate';
import ConverationIntents from './ConverationIntents'
import SentimentAnalysis from './SentimentAnalysis';
import DurationCard from './Duration';
import ConversationTable from './ConversationTable'
import ChannelsCard from './ChannelsCard';
import { useNavigate, useLocation  } from "react-router-dom";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import dayjs from 'dayjs';
import TextField from '@mui/material/TextField';
import { useContext } from "react";
import { DataContext } from "./DataContext";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import loaderImage from '../../assets/amelialoader.gif'
import BusinessMetricsChart from './BusinessMetrics';
import BusinessIntents from './BusinessIntents';
import FrustrationEscalationconvosucess from './FrustrationEscalationconvosucess';
import GroupedEscalationMetrics from './GroupedescalationMetrics';
import GroupedMisunderstandingMetrics from './GroupedmisunderstandingMetric';
const Dashboard = () => {
    // const { fetchData } = useContext(DataContext);
    const storedUser = localStorage.getItem("username");
    const storedStartDate = localStorage.getItem('startDate');
    const storedEndDate = localStorage.getItem('endDate');
    const userType = localStorage.getItem('userType');
           const token = localStorage.getItem("access_token");
  const [emptyData, setEmptyData] = useState(false);

    const navigate = useNavigate();
      const location = useLocation();
      console.log(location.state);


    const {
        analysisResults,
        analysisOverview,
        loading,
        businessMetrics,
        fetchDataFromAPI,
        businessIntents,
        misunderstandingResolution,
        frustrationescalationconvosuccess,
        
      Groupedescalationmetrics,
Groupedmisunderstandingmetrics,
        hasInitializedValue
       
      } = useContext(DataContext);
      const [hasInitialized, setHasInitialized] = useState(localStorage.getItem('hasInitialized') === 'true');
      console.log(hasInitializedValue,hasInitialized)
        // const { startDate, endDate } = useContext(DataContext);
        const maximumDate = dayjs(storedEndDate)
const today = dayjs(storedEndDate);
const minimumDate = dayjs(storedStartDate);
const miniselectDate = dayjs(storedStartDate)
    const oneWeekAgo = today.subtract(7, "day"); // today - 7 days
    const [fromDate, setFromDate] = useState(oneWeekAgo);
    const [toDate, setToDate] = useState(today);
   useEffect(() => {
  const fetchAnalysisDates = async () => {
    if (!location.state?.triggerFetch) {
      try {
        
console.log(token);
        const requestOptions = {
          method: "GET",
          headers: {
            Accept: "application/json",
                                    "x-token": token,

          },
        };

        const response = await fetch(
          `https://ameliaapp.sincera.net/dev/api/get-analysis-dates-from-db`,
          requestOptions
        );

        const result = await response.json();
        console.log("Export result:", result);

        if (result.status === 'success') {
          const maxDate = result.analytics_datarange_in_db[0]?.MaxDate;
          const minDate = result.analytics_datarange_in_db[0]?.MinDate;

          if (maxDate) {
            const to = dayjs(maxDate);
            const from = to.subtract(7, 'day');

            setFromDate(from);
            setToDate(to);
            setEmptyData(false)

            localStorage.setItem("startDate", minDate);
            localStorage.setItem("endDate", maxDate);
          //  let splitMin = minDate.spl
            fetchDataFromAPI(
              from.format('YYYY-MM-DD') + " 00:00",
              to.format('YYYY-MM-DD') + " 23:59",
              'Load',
              token
            );
          } else {
            setEmptyData(true);
            handleLogout();
          }
        }
      } catch (error) {
        console.error("Failed to fetch analysis dates:", error);
      }
    }
  };

  fetchAnalysisDates();
}, []);

// useEffect(() => {
//   if (fromDate && toDate) {
//     fetchDataFromAPI(
//       fromDate.format('YYYY-MM-DD') + " 00:00",
//       toDate.format('YYYY-MM-DD') + " 00:00",
//       "Load"
//     );
//   }
// }, [toDate]);
//     useEffect(() => {
//       // if (!location.state?.triggerFetch) {
//         console.log('test',endDate,storedEndDate,)
//         const hasInit = localStorage.getItem('hasInitialized');
//    if ( endDate && hasInit !== 'true') {
//      const to = dayjs(endDate);
//     const from = to.subtract(7, "day");
//     setFromDate(from);
//     setToDate(to);
//     // setHasInitialized(true);
//     // localStorage.setItem('hasInitialized',true);
//     setHasInitialized(true);
//   localStorage.setItem('hasInitialized', 'true');
//     console.log(endDate,startDate)
//   }
// // }
// }, [ endDate]);
    //   useEffect(() => {
    //      if (!location.state?.triggerFetch ) {
    //       console.log(fromDate,toDate)
    //     fetchDataFromAPI(dayjs(fromDate).format('YYYY-MM-DD')+" 00:00",dayjs(toDate).format('YYYY-MM-DD')+" 00:00",'Load');
    //   }
    // }, []);
   

// useEffect(() => {
//   const hasInit = localStorage.getItem('hasInitialized');

//   if (endDate && hasInit !== 'true') {
//     const to = dayjs(endDate);
//     const from = to.subtract(7, "day");

//     setFromDate(from);
//     setToDate(to);

//     localStorage.setItem('hasInitialized', 'true');
//     setHasInitialized(true);
//   }
// }, [endDate]);

// useEffect(() => {
//   if (fromDate && toDate && !location.state?.triggerFetch) {
//     console.log('Calling API with:', fromDate, toDate);

//     fetchDataFromAPI(
//       dayjs(fromDate).format('YYYY-MM-DD') + " 00:00",
//       dayjs(toDate).format('YYYY-MM-DD') + " 00:00",
//       'Load'
//     );
//   }
// }, [fromDate, toDate]);

      const handleFetchData = () => {
          localStorage.setItem('start',dayjs(fromDate).format("YYYY-MM-DD")+" 00:00");   
         localStorage.setItem('end',dayjs(toDate).format("YYYY-MM-DD")+" 23:59");   
console.log(token);
        fetchDataFromAPI(dayjs(fromDate).format('YYYY-MM-DD')+" 00:00",dayjs(toDate).format('YYYY-MM-DD')+" 23:59",'process',token);
    };

    useEffect(() => {
    // When returning from another page with triggerFetch
          console.log(location);

    if (location.state?.triggerFetch === true) {
      console.log(location.state.triggerFetch);
      const from = localStorage.getItem('start');
      const to = localStorage.getItem('end');
        fetchDataFromAPI(from,to,'process',token);
        console.log(fromDate,dayjs(from))
        setFromDate(dayjs(from));
        setToDate(dayjs(to));
              window.history.replaceState({}, document.title);
              // localStorage.removeItem('start');
              // localStorage.removeItem('end');

    }
  }, [location.state]);

    const handleLogout = () => {
        console.log('data')
        localStorage.clear();  // Clears all stored data
        sessionStorage.clear(); // Clears session storage (optional);
          localStorage.removeItem("access_token");

        navigate("/login"); // Redirect to login page (update path as needed)
    };
    const navigateInsights = () => {
      localStorage.removeItem('start');
              localStorage.removeItem('end');
              localStorage.removeItem('startDate');
              localStorage.removeItem('endDate');
      navigate("/date");

    }
    const displayDateRange = () => {
        const sameMonth = fromDate.format('MMM') === toDate.format('MMM');
        const sameYear = fromDate.format('YYYY') === toDate.format('YYYY');

        if (sameMonth && sameYear) {
            return `${fromDate.format('MMM D')}–${toDate.format('D')}, ${toDate.format('YYYY')}`;
        } else if (sameYear) {
            return `${fromDate.format('MMM D')}–${toDate.format('MMM D')}, ${toDate.format('YYYY')}`;
        } else {
            return `${fromDate.format('MMM D, YYYY')}–${toDate.format('MMM D, YYYY')}`;
        }
    };

  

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


                {/*----------------------------------------- body------------------------------ */}

                <Box sx={{}}>
                    <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center' }}>
                        <text className='comname1  hide-on-big' >
                            Conversation Analysis and Customer Experience Scoring Tool
                        </text>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 30, marginBottom: 30 }} >
                        <h4 style={{ fontSize: 20, fontWeight: 600, color: '#605192', marginTop: 20 }}>Amelia Analytics Dashboard ({displayDateRange()})</h4>
                        {/* <div style={{display:'flex',alignItems:'center',border:'1px solid #CCCCCC',height:25,borderRadius:12,paddingLeft:10,paddingRight:10,paddingTop:3,paddingBottom:3}}>
    <DateRangeIcon sx={{ fontSize: 20, color: "#5E43B2",paddingRight:2 }} />
        <p style={{fontSize:14}}>Jan 21,2025-Jan 27,2025</p>
      </div> */}
                                        
  <div>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
     <Box display="flex" gap={1} alignItems="center">
        
        <DatePicker
          sx={{ backgroundColor: "#fff",zIndex:0 }}
          label="From Date"
          value={fromDate}
          // onChange={(newValue) => setFromDate(newValue)}
            onChange={(newValue) => {
    setFromDate(newValue);
    if (newValue) {
      localStorage.setItem("start", dayjs(newValue).format("YYYY-MM-DD")+" 00:00");
    }
  }}
          maxDate={maximumDate}  // Cannot pick future date
          minDate={miniselectDate}  // Not before 2020 Jan 1
          slots={{
            openPickerIcon: () => (
              <CalendarTodayIcon sx={{ color: "#5E43B2" }} />
            ),
          }}
          renderInput={(params) => (
            <TextField {...params} size="small" />
          )}
        />

        <DatePicker
          sx={{ backgroundColor: "#fff" ,zIndex:0}}
          label="To Date"
          value={toDate}
          // onChange={(newValue) => setToDate(newValue)}
            onChange={(newValue) => {
    setToDate(newValue);
    if (newValue) {
      localStorage.setItem("end", dayjs(newValue).format("YYYY-MM-DD")+" 00:00");
    }
  }}
          minDate={fromDate || miniselectDate} // Cannot pick before FromDate
          maxDate={maximumDate} // Cannot pick future dates
          slots={{
            openPickerIcon: () => (
              <CalendarTodayIcon sx={{ color: "#5E43B2" }} />
            ),
          }}
          renderInput={(params) => (
            <TextField {...params} size="small" />
          )}
        />

        <Button
          onClick={handleFetchData}
          sx={{
            backgroundColor: "#5E43B2",
            height: "55px",
            "&:hover": {
              backgroundColor: "#605192",
            },
          }}
        >
          <ArrowForwardIcon sx={{ color: "#fff" }} />
        </Button>

        {localStorage.getItem('userType') === 'admin' && (<Button
        onClick={navigateInsights}
        sx={{
            // backgroundColor: "#5E43B2",
            border:'2px solid #5E43B2',
            color:"#5e43b2",
            height: "55px",
            "&:hover": {
              backgroundColor: "#605192",
              color:"#fff"
            },
          }}
        >
        GO To Process
        </Button>
        )}

      </Box>
     
    </LocalizationProvider>

                        </div>
  

                    </div>
                    {loading &&  !emptyData && (
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center",flexDirection:"column",height:"70vh" }}>
                        <CircularProgress size={50} />
                        {/* <img src={loaderImage} alt="Loading..." style={{ width: "350px" }} /> */}
                                  <div style={{marginTop:30}}>
                                    <text className='comname' >
                                      Loading ....
                                    </text>
                                  </div>
                    </Box>
                )
              } 
                  {!loading  &&  !emptyData && (
                    <Box marginTop={3} marginBottom={3}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={3}>
                                <Dashscreen data={analysisOverview} />
                                <div style={{ marginTop: 20 }}>
                                    <SuccessRateCard data={analysisOverview} fromDate={fromDate} toDate={toDate} />
                                </div>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                {/* <ConverationIntents data={analysisOverview} /> */}
                                                         <BusinessIntents data={businessIntents} fromDate={fromDate} toDate={toDate} />

                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                        <div style={{ marginTop: 20 }}>
                                            <ResolutionRateCard data={analysisOverview} fromDate={fromDate} toDate={toDate} />
                                        </div>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <div style={{ marginTop: 20 }}>
                                            <SentimentAnalysis  Avg={analysisOverview} />
                                        </div>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item xs={12} md={3}>
                                <Messages  Avg={analysisOverview} />
                                <div style={{ marginTop: 18 }}>
                                    <DurationCard  Avg={analysisOverview}  />
                                </div>
                                <div style={{ marginTop: 20 }}>
                                    {/* <ChannelsCard data={analysisOverview} /> */}
                                         <ConverationIntents data={misunderstandingResolution} fromDate={fromDate} toDate={toDate} />

                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                )}
                    {!loading  &&  !emptyData && (<Box mb={3}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                        <BusinessMetricsChart data={businessMetrics} />
                        </Grid>
                         <Grid item xs={12} md={6}>
                         {/* <BusinessIntents data={businessIntents} /> */}
                         <FrustrationEscalationconvosucess data={frustrationescalationconvosuccess}  fromDate={fromDate} toDate={toDate}/>
                                                         {/* <ConverationIntents data={misunderstandingResolution} Avg={analysisResults} /> */}

                         </Grid>
                      </Grid>
                    </Box>)
}
             {!loading  &&  !emptyData && (<Box mb={3}>
                      <Grid container spacing={2}>
                        
                        <Grid item xs={12} md={6}>
                          
                         <GroupedEscalationMetrics data={Groupedescalationmetrics}  fromDate={fromDate} toDate={toDate}/>
                        </Grid>
                         <Grid item xs={12} md={6}>
                         {/* <BusinessIntents data={businessIntents} /> */}
                         <GroupedMisunderstandingMetrics data={Groupedmisunderstandingmetrics}  fromDate={fromDate} toDate={toDate}/>
                                                         {/* <ConverationIntents data={misunderstandingResolution} Avg={analysisResults} /> */}

                         </Grid>
                      </Grid>
                    </Box>)
}
                   
                   {!loading && !emptyData && (<Box>
                        <ConversationTable fromDate={fromDate} toDate={toDate} isReady={!loading && !emptyData} token={token}/>
                    </Box>)
}
{emptyData && (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center",flexDirection:"column",height:"70vh" }}>
                        {/* <CircularProgress size={50} /> */}
                        {/* <img src={loaderImage} alt="Loading..." style={{ width: "350px" }} /> */}
                                  <div style={{marginTop:30}}>
                                    <text className='comname' >
No Data Found                                    </text>
                                  </div>
                    </Box>
)

}
                    

                </Box>


            </Box>
        </div>
    )
}
export default Dashboard
