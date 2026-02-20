import React, { useEffect, useState, useRef } from "react";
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
  Typography,
  Button,
  Breadcrumbs,
  TableSortLabel, CircularProgress, Backdrop
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ExpandIcon from "@mui/icons-material/Fullscreen";
import SearchIcon from "@mui/icons-material/Search";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {  useLocation, useNavigate } from "react-router-dom";
import Link from "@mui/material/Link";

import companyLogo from "../../assets/logo 1.png"; // Company logo
import Acouser from "../../assets/Account circle.png";
// import Jsonimg from "../../assets/JSON.png";
import dayjs from 'dayjs';
import { Pageview } from "@mui/icons-material";

const ConversationFullDataTable = () => {
     const token = localStorage.getItem("access_token");

  const tableRef = useRef(null);
  const isMobile = useMediaQuery("(max-width: 600px)");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
  const [isNavigating, setIsNavigating] = useState(false);
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("username")
  console.log(storedUser);
  const location = useLocation();
  console.log(location.state);
  const message = location.state?.message || "No data Received";
  const actionItem = location.state?.filterValue || '';
  const action = location.state?.action || '';
 const fromDate = location.state?.fromDate ;
 const dashboardData = location.state?.dashboardData;
 const toDate = location.state?.toDate;
 const filteredColumName = location.state?.filterColumn;
 const entryName = location.state?.entry;
//  const normalizedFromDate = dayjs(fromDate);
// const normalizedToDate = dayjs(toDate);
 const count = location.state?.count|| '';
   const [totalCount, setTotalCount] = useState(count);
console.log("Current path:", location.pathname);

  console.log(actionItem);
  console.log(message);
    const fromPage = location.state?.from;

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ConvIds, setConversationIds] = useState([])
  const [originalData, setOriginalData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredByActionData, setFilteredByActionData] = useState([]);
const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const totalConversations = localStorage.getItem("totalConv")

  useEffect(() => {
    console.log("Updated ConvIds:", ConvIds); // Logs after state updates
  }, [ConvIds]); // Runs only when ConvIds changes

  // First useEffect - parse and store cleaned data
  useEffect(() => {
    console.log(message);

    if (Array.isArray(message) && message.length > 0) {
      const processedMessage = message.map((obj) => {
        const newObj = { ...obj };

        if (
          typeof newObj.custom_intent_initiated === "string" &&
          newObj.custom_intent_initiated.trim().startsWith("[")
        ) {
          try {
            newObj.custom_intent_initiated = JSON.parse(newObj.custom_intent_initiated);
          } catch (err) {
            console.error("Failed to parse custom_intent_initiated:", err);
            newObj.custom_intent_initiated = [];
          }
        }

        return newObj;
      });

      setOriginalData(processedMessage);  // 🔹 save cleaned version for filtering
      setData(processedMessage);          // 🔹 show in table

      const conversationIds = processedMessage.map((obj) => ({
        conversation_id: obj.Conversation_ID,
        count: ` - ${obj.User_Name} (${obj.Messages_Count} Messages)`
      }));

      setConversationIds(conversationIds);
    } else {
      setData([]);
      setOriginalData([]);
    }

    setLoading(false);
  }, []);
 const   resettingData = (value) => {
   console.log(value);

    if (Array.isArray(value) && value.length > 0) {
      const processedMessage = value.map((obj) => {
        const newObj = { ...obj };

        if (
          typeof newObj.custom_intent_initiated === "string" &&
          newObj.custom_intent_initiated.trim().startsWith("[")
        ) {
          try {
            newObj.custom_intent_initiated = JSON.parse(newObj.custom_intent_initiated);
          } catch (err) {
            console.error("Failed to parse custom_intent_initiated:", err);
            newObj.custom_intent_initiated = [];
          }
        }

        return newObj;
      });

      setOriginalData(processedMessage);  // 🔹 save cleaned version for filtering
      setData(processedMessage);          // 🔹 show in table
    setFilteredByActionData(processedMessage); // ✅ update filtered immediately

      const conversationIds = processedMessage.map((obj) => ({
        conversation_id: obj.Conversation_ID,
        count: ` - ${obj.User_Name} (${obj.Messages_Count} Messages)`
      }));

      setConversationIds(conversationIds);
    } else {
      setData([]);
      setOriginalData([]);
    }

    setLoading(false);
 }
  useEffect(() => {
    console.log(action)
      // if (!action || !actionItem || !originalData.length) return;

    if (action === 'filter') {
   const normalizedTarget = actionItem.toLowerCase().replace(/\s|_/g, '');
      const actionFiltered = originalData.filter((item) =>
        Array.isArray(item.custom_intent_initiated) &&
  item.custom_intent_initiated.some((intent) =>
      intent.toLowerCase().replace(/\s|_/g, '') === normalizedTarget
    )      );
      setFilteredByActionData(actionFiltered);
    } else if (action === 'Resolution') {
   const normalizedTarget = actionItem === 'Yes' ? 'Y' : actionItem === 'No' ? 'N' : actionItem;
;
      const actionFiltered = originalData.filter(
        (item) => item.Resolution === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
      
    } else if (action === 'ConversationIntent') {
   const normalizedTarget = actionItem;
   console.log(normalizedTarget);
      const actionFiltered = originalData.filter(
        (item) => item.Misunderstanding_Resolution_metrics === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
    } else if (action === 'Conversation_Successful') {
   const normalizedTarget = actionItem === 'Yes' ? 'Y' : actionItem === 'No' ? 'N' : actionItem;
;
      const actionFiltered = originalData.filter(
        (item) => item.Resolution === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
      
    } else if (action === 'FrustrationEscalationSuccess') {
   const normalizedTarget = actionItem;
   console.log(normalizedTarget);
      const actionFiltered = originalData.filter(
        (item) => item.Frustration_Escalation_ConvoSuccess_metrics === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
    } else if (action === 'GroupedEscalation') {
   const normalizedTarget = actionItem;
   console.log(normalizedTarget);
      const actionFiltered = originalData.filter(
        (item) => item.Escalation_Classification === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
    }else if (action === 'GroupedMisunderstanding') {
   const normalizedTarget = actionItem;
   console.log(normalizedTarget);
      const actionFiltered = originalData.filter(
        (item) => item.Misunderstanding_Classification === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
    } else if (action === 'viewAll') {
      console.log(originalData);
      setFilteredByActionData(originalData); // Show all
    }  else if (action === 'GroupedEscalationView') {
   const normalizedTarget = actionItem;
   console.log(normalizedTarget);
      const actionFiltered = originalData.filter(
        (item) => item.Escalation_Trigger === normalizedTarget

          );
      setFilteredByActionData(actionFiltered);
    }else {
      setFilteredByActionData([]); // No match
    }
  }, [action, actionItem,originalData]);

  useEffect(() => {
    console.log('filtered',filteredByActionData)
    if (searchTerm.trim() === "") {
      setData(filteredByActionData); // Show all parsed data when search is empty
    } else {
      const filteredData = filteredByActionData.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setData(filteredData);
    }
  }, [searchTerm, filteredByActionData]);

  const handleRowClick = (row) => {
    setIsNavigating(true);
    
    const requestOptions = {
      method: "GET",
      headers: {
        Accept: "application/json",
                                "x-token": token,

      },
    };

    fetch("https://ameliaapp.sincera.net/dev/api/conversation-details/" + row.Conversation_ID, requestOptions)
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
        if (result.detail === undefined) {
          navigate('/detailedAnalysis', { state: { message: result, selectedConversationDetails: row, ConversationList: ConvIds, FullData: data } });

        }

      })
      .catch((error) => console.error(error))
      .finally(() => {
        setIsNavigating(false); // hide overlay loader
      });

    // alert(`Clicked on Conversation ID: ${row.Conversation_ID}`);
  };

  const fetchDataFromPaginatedFilteredAPI = (Noofpage) => {
    console.log(Noofpage)
  
//       const toDateString = toDate.format('YYYY-MM-DD') + " 00:00";
// const fromDateString = fromDate.format('YYYY-MM-DD') + " 00:00";
        
// const toDateString = dayjs(toDate).format('YYYY-MM-DD') + " 00:00";
// const fromDateString = dayjs(fromDate).format('YYYY-MM-DD') + " 00:00";
// const toDateString = normalizedToDate.format('YYYY-MM-DD') + " 00:00";
// const fromDateString = normalizedFromDate.format('YYYY-MM-DD') + " 00:00";
    const requestOptions = {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-token": token
      },
    };
    // let pageData = localStorage.getItem('currentpageNumber');
    // let rowsPerPage = localStorage.getItem('rowsperpage');
    // if(action === 'filter') {
    //   let  columnName = 'custom_intent_initiated'
    // }

    fetch(`https://ameliaapp.sincera.net/dev/api/get-metrics-filtered-analytics-data-paginated?start_date=${fromDate}&end_date=${toDate}&page=${Noofpage}&page_size=${rowsPerPage}&filter_column_name=${filteredColumName}&filter_column_value=${entryName}`, requestOptions)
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
          resettingData(result.results);
//                 setOriginalData(result.results);  // 🔹 save cleaned version for filtering

// setData(result.results);
// setLoading(false);

        } 

      })
      .catch((error) => console.error(error))
      .finally(() => {
      });
  }
  const exportTableToExcel = () => {
    console.log('test')
    // if (!tableRef.current) return;

    // Convert the table to a worksheet
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "TableData");

    // Convert to buffer and save
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const dataBlob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(dataBlob, "Conversation_table.xlsx");
  }

  const navigateToTablePage = () => {
    navigate('/conversationTable');
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"; // Handle missing values
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false // 24-hour format
    }).replace(",", "");
  };
  const formatYesNo = (value) => {
    return value === "Y" ? "Yes" : value === "N" ? "No" : "Partial"; // Default fallback
  };
  const formatYesNo1 = (value) => {
    if (value !== null) {
      return value === "Y" ? "Yes" : value === "N" ? "No" : "Partial"; // Default fallback
    } else {
      return "N/A"
    }
  };
  const handleLogout = () => {
    console.log('data')
    localStorage.clear();  // Clears all stored data
    sessionStorage.clear(); // Clears session storage (optional);
      localStorage.removeItem("access_token");

    navigate("/login");
    // Redirect to login page (update path as needed)
  };
  const CapitalizeText = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };
  const limit = 12;
  const truncateText = (text, limit) => {
    return text.length > limit ? text.substring(0, limit) + "..." : text;
  };

  // useEffect(() => {
  //   console.log(message);
  //   if (Array.isArray(message) && message.length > 0) {
  //    const processedMessage = message.map((obj) => {
  //     const newObj = { ...obj };

  //     if (
  //       typeof newObj.custom_intent_initiated === "string" &&
  //       newObj.custom_intent_initiated.trim().startsWith("[")
  //     ) {
  //       try {
  //         newObj.custom_intent_initiated = JSON.parse(newObj.custom_intent_initiated);
  //       } catch (err) {
  //         console.error("Failed to parse custom_intent_initiated:", err);
  //         newObj.custom_intent_initiated = [];
  //       }
  //     }

  //     return newObj;
  //   });

  //   setData(processedMessage);
  //   console.log("Processed message:", processedMessage);
  //     const conversationIds = message.map((obj) => ({
  //       conversation_id: obj.Conversation_ID,
  //       count: " - " + obj.User_Name + " (" + obj.Messages_Count + " Messages)"
  //     }));

  //     setConversationIds(conversationIds);
  //   } else {
  //     setData([]); // Ensure `data` is an empty array to avoid rendering issues
  //   }
  //   setLoading(false); // Ensure loading is always set to false
  //   console.log(loading)
  // }, []);
  // useEffect(() => {
  //   if (searchTerm.trim() === "") {
  //     setData(message); // Show all data when search is cleared
  //   } else {
  //     const filteredData = message.filter((item) =>
  //       Object.values(item).some((value) =>
  //         String(value).toLowerCase().includes(searchTerm.toLowerCase())
  //       )
  //     );
  //     setData(filteredData);
  //   }
  // }, [searchTerm, message]);
  const handleSort = (column) => {
    const isAsc = sortConfig.key === column && sortConfig.direction === "asc";
    const direction = isAsc ? "desc" : "asc";

    const sortedData = [...data].sort((a, b) => {
      if (a[column] < b[column]) return direction === "asc" ? -1 : 1;
      if (a[column] > b[column]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setSortConfig({ key: column, direction });
    setData(sortedData);
  };
  const handleSearch = (event) => {

    setSearchTerm(event.target.value.toLowerCase());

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
        <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center' }}>
          <text className='comname1 hide-on-big' >
            Conversation Analysis and Customer Experience Scoring Tool
          </text>
        </div>

        {/* <Box sx={{ margin: 3 }}>
          <div role="presentation"  onClick={() => {
    const start = localStorage.getItem("start");
    const end = localStorage.getItem("end");

    if (start  && end) {
      // if(Pageview === 'Full' )
      navigate("/dashboard", { state: { triggerFetch: true } });
    } else {
      navigate("/dashboard", { state: { triggerFetch: false } });
    }
  }}>
            <Breadcrumbs aria-label="breadcrumb">
              <Link style={{ color: "#737277", textDecoration: 'none' }} href="/dashboard">
                Dashboard
              </Link>
 {fromPage === "expandView" && (
        <Link
          style={{ color: "#737277", textDecoration: "none", cursor: "pointer" }}
          // onClick={() => navigate("/groupedEscalationMetricsExpandView")}
          onClick={() => {
    const start = localStorage.getItem("start");
    const end = localStorage.getItem("end");
   console.log(start,end)
    if (start  && end) {
      navigate("/groupedEscalationMetricsExpandView", { state: { data:dashboardData , fromDate: start ,toDate:end} });
    } else {
      console.log('dahboard')
      navigate("/dashboard", { state: { triggerFetch: false } });
    }
  }}
        >
          Expand View
        </Link>
      )}
              <Typography sx={{ color: '#4f2580' }}>Conversations Table</Typography>
            </Breadcrumbs>
          </div>
        </Box> */}

<Box sx={{ margin: 3 }}>
  <Breadcrumbs aria-label="breadcrumb">

    {/* Dashboard breadcrumb */}
    <Link
      sx={{ color: "#737277", textDecoration: "none", cursor: "pointer" }}
      onClick={() => {
        const start = localStorage.getItem("start");
        const end = localStorage.getItem("end");

        navigate("/dashboard", {
          state: { triggerFetch: !!(start && end) }
        });
      }}
    >
      Dashboard
    </Link>

    {/* Expand View breadcrumb */}
    {dashboardData && (
      <Link
        sx={{ color: "#737277", textDecoration: "none", cursor: "pointer" }}
        onClick={() => {
          const start = localStorage.getItem("startDate");
          const end = localStorage.getItem("endDate");

          // if (start && end) {
            navigate("/groupedEscalationMetricsExpandView", {
              state: {
                data: dashboardData,
                fromDate: start,
                toDate: end
              }
            });
          // } else {
          //   navigate("/dashboard", { state: { triggerFetch: false } });
          // }
        }}
      >
        Expand View
      </Link>
    )}

    {/* Current page (no click) */}
    <Typography sx={{ color: "#4f2580" }}>
      Conversations Table
    </Typography>

  </Breadcrumbs>
</Box>

        <Box sx={{ display: "flex", justifyContent: "center", margin: 3 }}>




          <Paper elevation={4} sx={{
            p: isMobile ? 1 : 3, width: "97%", borderRadius: "12px",
            border: '1px solid #c5c4ca ',
            boxShadow: '0px 4px 4px 0px #00000040',
          }}>
            <Box display="flex" flexDirection={isMobile ? "column" : "row"} justifyContent="space-between" alignItems="center" mb={3}>
             {actionItem !== '' &&
              <Typography variant={isMobile ? "h6" : "h5"} fontWeight={600} color="#4F2580">{totalCount} Conversations</Typography> }
              {actionItem === '' &&
              <Typography variant={isMobile ? "h6" : "h5"} fontWeight={600} color="#4F2580">{data.length} Conversations</Typography> }
              <Box display="flex" flexDirection={isMobile ? "column" : "row"} gap={2} alignItems="center">

                {/* <Box display="flex" alignItems="center" border="1px solid #ccc" borderRadius={2} px={2} py={1} bgcolor="white">
              <SearchIcon sx={{ color: "#4F2580", mr: 1 }} />
              <TextField
                size="small"
                variant="standard"
                placeholder="Search..."
                fullWidth
                InputProps={{ disableUnderline: true }}
              />
            </Box> */}
                <Box

                  display="flex"

                  alignItems="center"

                  border="1px solid #ccc"

                  borderRadius={2}

                  px={2}

                  py={1}

                  bgcolor="white"

                >
                  <TextField

                    size="small"

                    variant="standard"

                    placeholder="Search..."

                    fullWidth

                    value={searchTerm}

                    onChange={handleSearch}

                    InputProps={{ disableUnderline: true }}

                  />

                </Box>
                <Box display="flex">
                  <IconButton onClick={exportTableToExcel}>
                    <DownloadIcon sx={{ color: "#7D6DB1" }} />
                  </IconButton>
                  {/* <IconButton onClick={navigateToTablePage}>
                <ExpandIcon sx={{ color: "#7D6DB1" }} />
              </IconButton> */}
                </Box>
              </Box>
            </Box>
            
            {loading ? (
              <p>Loading data...</p>
            ) : data.length > 0 ? (
              <>
                {action === 'filter' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>{CapitalizeText(actionItem)}</strong>
      </Typography>
    )}
              {action === 'Resolution' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>{action}: {actionItem}</strong>
      </Typography>
    )}
                {action === 'ConversationIntent' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>Misunderstanding Resolution Metrics :{actionItem}</strong>
      </Typography>
    )}
    {action === 'FrustrationEscalationSuccess' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>Frustration Escalation Success Metrics :{actionItem}</strong>
      </Typography>
    )}
    {action === 'GroupedEscalation' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>Grouped Escalation Metrics :{actionItem}</strong>
      </Typography>
    )}
    {action === 'GroupedEscalationView' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>Grouped Escalation Metrics :{actionItem}</strong>
      </Typography>
    )}
     {action === 'GroupedMisunderstanding' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>Grouped Escalation Metrics :{actionItem}</strong>
      </Typography>
    )}
                {action === 'Conversation_Successful' && actionItem && (
      <Typography variant="subtitle1" sx={{ mb: 2, color: '#555', fontWeight: '500' }}>
        🔍 Showing filtered results for: <strong>{action}: {actionItem}</strong>
      </Typography>
    )}
              <TableContainer > 
                 {/* {actionItem !== '' && */}
                  <TablePagination stickyHeader
                              rowsPerPageOptions={[5, 10, 25, 50, 100]}
                              component="div"
                              count={totalCount}
                              rowsPerPage={rowsPerPage}
                              page={page}
                              onPageChange={(event, newPage) => 
                                {
                                  console.log(event,newPage)
                                  // setProcessChange(true);
                                  setPage(newPage);
                                  fetchDataFromPaginatedFilteredAPI(newPage+1);
                        // localStorage.setItem('currentpageNumber', newPage+1);
                        // localStorage.setItem('rowsperpage', rowsPerPage);
                                  // setPagedata(newPage+1);
                              }}
                              onRowsPerPageChange={(event) => {
                                setRowsPerPage(parseInt(event.target.value, 10));
                                                  // setProcessChange(true);
                
                                setPage(0); // reset to first page
                              }}
                            />
{/* } */}
                <Table >
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#7D6DB1" }}>
                      {[
                        { key: "Conversation_ID", label: "Conv Id" },
                        { key: "Analysis_Date", label: "Date & Time" },
                        { key: "Duration_Seconds", label: "Duration (s)" },
                        { key: "Initial_Channel", label: "Channel" },
                        { key: "BusinessIntent", label: "Business Intent" },
                        // { key: "Intent", label: "Intent" },
                        { key: "Sentiment_Score", label: "Sentiment (1-10)" },
                        { key: "Conversation_Successful", label: "Successful ?" },
                        { key: "Frustration_Score", label: "Frustration (1-10)" },
                        { key: "Messages_Count", label: "Total Msgs" },
                        { key: "User_Messages_Count", label: "User Msgs" },
                        { key: "Amelia_Messages_Count", label: "Amelia Msgs" },
                        { key: "Misunderstandings", label: "Misunderstanding" },
                        { key: "Resolution", label: "Resolved ?" },
                        { key: "rating", label: "Rating" },
                        { key: "useAmeliaAgain", label: "UseAmeliaAgain" }
                      ].map(({ key, label }) => (
                        <TableCell key={key} sx={{
                          color: "#fff", fontWeight: "bold", fontSize: "14px", backgroundColor: "#7D6DB1", whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          border: 'none'
                        }}>
                          <TableSortLabel
                            active={true}
                            direction={
                              sortConfig.key === key ? sortConfig.direction : "asc"
                            }
                            onClick={() => handleSort(key)}
                            sx={{
                              color: "#fff", // Ensures the label text is white
                              "& .MuiTableSortLabel-icon": {
                                color: "#fff !important", // Ensures the sorting icon is white
                              },
                            }}
                          >
                            <span style={{ color: "#fff" }}>{label}</span>{" "}
                            {/* White label text */}
                          </TableSortLabel>              </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.map((item, index) => (
                      <TableRow key={index}>
                        {/* <TableCell sx={{ color: "#737277", fontWeight: "bold" }}>{item.Conversation_ID || "N/A"}</TableCell> */}
                        <TableCell sx={{ color: "#737277", fontWeight: "bold" }}><Button onClick={() => handleRowClick(item)} sx={{ textTransform: "none", color: "#737277", textDecoration: "underline", "&:hover": { color: "darkblue" }, }}>
                          {item.Conversation_ID || "N/A"} </Button></TableCell>
                        <TableCell sx={{ color: "#737277" }}>{formatDate(item.Analysis_Date) || "N/A"}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{item.Duration_Seconds || "N/A"}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{CapitalizeText(item.Initial_Channel) || "N/A"}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{Array.isArray(item.custom_intent_initiated)
    ? item.custom_intent_initiated.map((intent) => CapitalizeText(intent)).join(', ')
    : CapitalizeText(item.custom_intent_initiated)}</TableCell>
                        {/* <TableCell sx={{ color: "#737277" }}>{CapitalizeText(item.Intent)}</TableCell> */}
                        <TableCell sx={{ color: "#737277" }}>{item.Sentiment_Score}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{formatYesNo(item.Conversation_Successful)}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{item.Frustration_Score}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{item.Messages_Count}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{item.User_Messages_Count}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{item.Amelia_Messages_Count}</TableCell>
                        <TableCell sx={{ color: "#737277" }}><Tooltip title={item.Misunderstanding} arrow>
                          <span>{truncateText(item.Misunderstanding, 12)}</span>
                        </Tooltip></TableCell>
                        <TableCell sx={{ color: "#737277" }}>{formatYesNo(item.Resolution)}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{formatYesNo1(item.rating)}</TableCell>
                        <TableCell sx={{ color: "#737277" }}>{formatYesNo1(item.useAmeliaAgain)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              </>
            ) : (
              <p>No data available.</p>
            )}
            {isNavigating &&
              <Backdrop open={isNavigating} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, color: '#fff' }} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}>
                <CircularProgress color="inherit" />
              </Backdrop>
            }
          </Paper>
        </Box>
      </Box>
    </div>
  );
};

export default ConversationFullDataTable;
