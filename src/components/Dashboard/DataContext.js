import React, { createContext, useState } from 'react';
import dayjs from 'dayjs';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // const [analysisResults, setAnalysisResults] = useState('');
  const [analysisOverview, setAnalysisOverview] = useState('');
  const [businessMetrics,setBusinessMetrics] = useState('')
  const [loading, setLoading] = useState(true);
  const [businessIntents,setBusinessIntents]= useState('');
  const [misunderstandingResolution , setmisunderstandingResolution ] = useState('');
  const [frustrationescalationconvosuccess,setfrustrationescalationconvosuccess ] = useState('');
  const [Groupedescalationmetrics, setGroupedEscalationMetrics] = useState('');
  const [Groupedmisunderstandingmetrics,setGroupedmisunderstandingmetrics] = useState('');
  const [startDate,setstartDate] = useState('');
  const [endDate,setEndDate] =useState('');;
  const [emptyData, setEmptyData] = useState(false);
  const [hasInitializedValue,sethasInitializedValue] = useState(true);
      //  const token = localStorage.getItem("access_token");

 
 

  const fetchDataFromAPI = async (from,to,type,token) => {
    console.log(from,to,type);
    setLoading(true);
     
    if(type === 'process') {
       setstartDate(from);
    setEndDate(to);
      await fetchOverview(from,to,token);

    } else {

sethasInitializedValue(false);

      setstartDate(from);
    setEndDate(to);
      await fetchOverview(from,to,token);
  }
  };

  const getDetails = async (from,to,token) => {
    try {
      

      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/conversations`, requestOptions)
        .then(res => res.json());

      // console.log("Table result:", result);
      // localStorage.setItem("totalConv", result.total_analyzed);

      // setAnalysisResults(result);

      await analyzeBatch(from,to);
    } catch (error) {
      console.error("fetchTableData error:", error);
    }
  }

  const analyzeBatch = async (from,to,token) => {
    console.log(from,to)

    try {
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      myHeaders.append("x-token",token)
      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };

      const response = await fetch( `https://ameliaapp.sincera.net/dev/api/analyze-all?start_date=${from}&end_date=${to}`, requestOptions);
      const result = await response.json();

      console.log("Analyze result:", result);

      if (result.status === 'success') {
        await fetchOverview(from,to);
      }
    } catch (error) {
      console.error("analyzeBatch error:", error);
    }
  };

  // const fetchTableData = async (from,to) => {
  //   console.log(from,to)
  //   try {
  

  //     const requestOptions = {
  //       method: "GET",
  //       headers: {
  //         Accept: "application/json",
  //                         "x-token": token,

  //       },
  //     };

  //     const result = await fetch(`https://ameliaapp.sincera.net/dev/api/get-analytics-data?start_date=${from}&end_date=${to}`, requestOptions)
  //       .then(res => res.json());

  //     console.log("Table result:", result);
  //     localStorage.setItem("totalConv", result.results.length);

  //     setAnalysisResults(result);

  //     await fetchOverview(from,to);
  //   } catch (error) {
  //     console.error("fetchTableData error:", error);
  //   }
  // };

  const fetchOverview = async (from,to,token) => {
    try {
   
      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/analytics-overview?startdate=${from}&enddate=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      setAnalysisOverview(result);
      await fetchBusinessMetrics(from,to,token);

      // setLoading(false);
    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };
  const fetchBusinessMetrics = async (from,to,token) => {
    try {


      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/get-business-metrics?start_date=${from}&end_date=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      setBusinessMetrics(result);
      await fetchBusinessIntents(from,to,token)
      // setLoading(false);
    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };
  const fetchBusinessIntents = async (from,to,token) => {
    try {
     

      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/get-conversation-intent?start_date=${from}&end_date=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      setBusinessIntents(result);
      // setLoading(false);
            await fetchMisunderstandingresultionMetrics(from,to,token)

    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };
  const fetchMisunderstandingresultionMetrics = async (from,to,token) => {
    try {


      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/get-misunderstanding-resolution-metrics?start_date=${from}&end_date=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      await fetchsetfrustrationescalationconvosuccessMetrics(from,to,token)
      setmisunderstandingResolution(result);
      // setLoading(false);
    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };
    const fetchsetfrustrationescalationconvosuccessMetrics = async (from,to,token) => {
    try {
   

      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/frustration-escalation-convosuccess-metrics?start_date=${from}&end_date=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      setfrustrationescalationconvosuccess(result);
            await fetchGroupedEscalationMetrics(from,to,token)

      // setLoading(false);
    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };
    const fetchGroupedEscalationMetrics = async (from,to,token) => {
    try {
     

      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/get-grouped-escalation-metrics?start_date=${from}&end_date=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      setGroupedEscalationMetrics(result);
                  await fetchGroupedMisunderstandingMetrics(from,to,token)

      // setLoading(false);
    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };
     const fetchGroupedMisunderstandingMetrics = async (from,to,token) => {
    try {
      

      const requestOptions = {
        method: "GET",
        headers: {
          Accept: "application/json",
                          "x-token": token,

        },
      };

      const result = await fetch(`https://ameliaapp.sincera.net/dev/api/get-grouped-misunderstanding-metrics?start_date=${from}&end_date=${to}`, requestOptions)
        .then(res => res.json());

      console.log("Overview result:", result);
      setGroupedmisunderstandingmetrics(result);
      setLoading(false);
    } catch (error) {
      console.error("fetchOverview error:", error);
    }
  };

  return (
    <DataContext.Provider value={{
      analysisOverview,
      loading,
      businessMetrics,
      businessIntents,
      misunderstandingResolution,
      frustrationescalationconvosuccess,
      Groupedescalationmetrics,
      Groupedmisunderstandingmetrics,
      startDate,endDate,
      hasInitializedValue,
      fetchDataFromAPI
    }}>
      {children}
    </DataContext.Provider>
  );
};
