import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login/Login";
// import Dashboard from "./components/Dashboard";
import Dashboard from "./components/Dashboard/Dashboard"
// import { Dashboard } from "@mui/icons-material";
import ConversationAnalysis from "./components/DetailedAnalysis/DetailedAnalysis";
// import ConversationTable from "./components/Dashboard/Dashboard/ConversationTable";
import ConversationFullDataTable from "./components/Dashboard/ConversationFullDataTable";
import DatePage from "./components/DatePage";
import GroupedEscalationMetricsExpandView from "./components/Dashboard/GroupedEscalationMetricsExpandView";

import './App.css';
import { createTheme, ThemeProvider } from "@mui/material/styles";
// import GroupedEscalationMetricsExpandView from "./components/Dashboard/GroupedEscalationMetricsExpandView";
// import Table from "./components/Dashboard/Table";

const theme = createTheme({
  typography: {
    fontFamily: "'Instrument Sans', sans-serif",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
         Margin:0,
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
    {/* <Router> */}
      <Routes>
      <Route path="/date" element={<DatePage />} />
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path = "/conversationTable" element={<ConversationFullDataTable />} />
        <Route path="/detailedAnalysis" element={<ConversationAnalysis />}/>
        <Route path="/groupedEscalationMetricsExpandView" element={<GroupedEscalationMetricsExpandView />}/>

      </Routes>
    {/* </Router> */}
    </ThemeProvider>
  );
}

export default App;
