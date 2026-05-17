import React, { useEffect, useState } from "react";
import "../Dashboard.css";

import axios from "axios";

import {
  Bar,
  Pie,
  Line
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  // FETCH DATA

  const fetchData = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/data"
      );

      setData(res.data);
      setFilteredData(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // APPLY FILTERS

  const applyFilters = (
    region,
    topic,
    country,
    searchText
  ) => {

    let filtered = data;

    // REGION FILTER

    if (region !== "") {

      filtered = filtered.filter(
        item => item.region === region
      );
    }

    // TOPIC FILTER

    if (topic !== "") {

      filtered = filtered.filter(
        item => item.topic === topic
      );
    }

    // COUNTRY FILTER

    if (country !== "") {

      filtered = filtered.filter(
        item => item.country === country
      );
    }

    // SEARCH FILTER

    if (searchText !== "") {

      filtered = filtered.filter(
        item =>
          item.title &&
          item.title
            .toLowerCase()
            .includes(searchText.toLowerCase())
      );
    }

    setFilteredData(filtered);
  };

  // REGION

  const handleRegionFilter = (region) => {

    setSelectedRegion(region);

    applyFilters(
      region,
      selectedTopic,
      selectedCountry,
      search
    );
  };

  // TOPIC

  const handleTopicFilter = (topic) => {

    setSelectedTopic(topic);

    applyFilters(
      selectedRegion,
      topic,
      selectedCountry,
      search
    );
  };

  // COUNTRY

  const handleCountryFilter = (country) => {

    setSelectedCountry(country);

    applyFilters(
      selectedRegion,
      selectedTopic,
      country,
      search
    );
  };

  // SEARCH

  const handleSearch = (text) => {

    setSearch(text);

    applyFilters(
      selectedRegion,
      selectedTopic,
      selectedCountry,
      text
    );
  };

  // BAR CHART DATA

  const intensityData = {

    labels: filteredData
      .slice(0, 10)
      .map(item => item.topic),

    datasets: [
      {
        label: "Intensity",

        data: filteredData
          .slice(0, 10)
          .map(item => item.intensity),

        backgroundColor: [
          "#7367f0",
          "#00cfe8",
          "#28c76f",
          "#ff9f43",
          "#ea5455",
          "#9f8fff",
          "#3b82f6",
          "#8b5cf6",
          "#06b6d4",
          "#14b8a6"
        ],

        borderRadius: 10
      }
    ]
  };

  // PIE CHART DATA

  const relevanceData = {

    labels: filteredData
      .slice(0, 5)
      .map(item => item.region),

    datasets: [
      {
        label: "Relevance",

        data: filteredData
          .slice(0, 5)
          .map(item => item.relevance),

        backgroundColor: [
          "#7367f0",
          "#00cfe8",
          "#28c76f",
          "#ff9f43",
          "#ea5455"
        ]
      }
    ]
  };

  // LINE CHART DATA

  const likelihoodData = {

    labels: filteredData
      .slice(0, 10)
      .map(item => item.country),

    datasets: [
      {
        label: "Likelihood",

        data: filteredData
          .slice(0, 10)
          .map(item => item.likelihood),

        borderColor: "#00cfe8",
        backgroundColor: "#00cfe8",
        tension: 0.4
      }
    ]
  };

  // CHART OPTIONS

  const chartOptions = {

    responsive: true,

    plugins: {

      legend: {
        labels: {
          color: "white"
        }
      }
    },

    scales: {

      x: {
        ticks: {
          color: "white"
        },
        grid: {
          color: "rgba(255,255,255,0.08)"
        }
      },

      y: {
        ticks: {
          color: "white"
        },
        grid: {
          color: "rgba(255,255,255,0.08)"
        }
      }
    }
  };

  return (

    <div className="dashboard-container">

      {/* SIDEBAR */}

      <div className="sidebar">

        <div className="logo">
          Mizan Style
        </div>

        <ul className="sidebar-menu">

          <li>📊 Analytics</li>

          <li>📈 Charts</li>

          <li>📑 Reports</li>

          <li>💡 Insights</li>

          <li>🌍 Regions</li>

          <li>⚡ Performance</li>

        </ul>

      </div>

      {/* MAIN CONTENT */}

      <div className="main-content">

        {/* TOPBAR */}

        <div className="topbar">

          <h1 className="dashboard-title">
            Premium Dashboard
          </h1>

          <div className="profile-box"></div>

        </div>

        {/* KPI GRID */}

        <div className="kpi-grid">

          {/* CARD 1 */}

          <div className="kpi-card">

            <div className="kpi-content">

              <h3>{filteredData.length}</h3>

              <p>Total Records</p>

            </div>

          </div>

          {/* CARD 2 */}

          <div className="kpi-card">

            <div className="kpi-content">

              <h3>

                {
                  filteredData.reduce(
                    (acc, item) =>
                      acc + (item.intensity || 0),
                    0
                  )
                }

              </h3>

              <p>Total Intensity</p>

            </div>

          </div>

          {/* CARD 3 */}

          <div className="kpi-card">

            <div className="kpi-content">

              <h3>

                {
                  filteredData.reduce(
                    (acc, item) =>
                      acc + (item.likelihood || 0),
                    0
                  )
                }

              </h3>

              <p>Total Likelihood</p>

            </div>

          </div>

        </div>

  {/* FILTER SECTION */}

<div className="filter-container">

  {/* SEARCH */}

  <div className="filter-box search-box">

    <label>
      Search
    </label>

    <input
      type="text"
      className="form-control"
      placeholder="Search title..."
      value={search}
      onChange={(e) =>
        handleSearch(e.target.value)
      }
    />

  </div>

  {/* REGION */}

  <div className="filter-box">

    <label>
      Region
    </label>

    <select
      className="form-select"
      value={selectedRegion}
      onChange={(e) =>
        handleRegionFilter(e.target.value)
      }
    >

      <option value="">
        All Regions
      </option>

      {
        [...new Set(
          data
            .filter(item => item.region)
            .map(item => item.region)
        )]

        .map((region, index) => (

          <option
            key={index}
            value={region}
          >

            {region}

          </option>
        ))
      }

    </select>

  </div>

  {/* TOPIC */}

  <div className="filter-box">

    <label>
      Topic
    </label>

    <select
      className="form-select"
      value={selectedTopic}
      onChange={(e) =>
        handleTopicFilter(e.target.value)
      }
    >

      <option value="">
        All Topics
      </option>

      {
        [...new Set(
          data
            .filter(item => item.topic)
            .map(item => item.topic)
        )]

        .map((topic, index) => (

          <option
            key={index}
            value={topic}
          >

            {topic}

          </option>
        ))
      }

    </select>

  </div>

  {/* COUNTRY */}

  <div className="filter-box">

    <label>
      Country
    </label>

    <select
      className="form-select"
      value={selectedCountry}
      onChange={(e) =>
        handleCountryFilter(e.target.value)
      }
    >

      <option value="">
        All Countries
      </option>

      {
        [...new Set(
          data
            .filter(item => item.country)
            .map(item => item.country)
        )]

        .map((country, index) => (

          <option
            key={index}
            value={country}
          >

            {country}

          </option>
        ))
      }

    </select>

  </div>

</div>

        {/* CHART GRID */}

        <div className="chart-grid">

          {/* BAR CHART */}

          <div className="chart-card">

            <h4>
              Intensity by Topics
            </h4>

            <Bar
              data={intensityData}
              options={chartOptions}
            />

          </div>

          {/* PIE CHART */}

          <div className="chart-card">

            <h4>
              Relevance by Region
            </h4>

            <Pie
              data={relevanceData}
              options={{
                plugins: {
                  legend: {
                    labels: {
                      color: "white"
                    }
                  }
                }
              }}
            />

          </div>

          {/* LINE CHART */}

          <div className="chart-card">

            <h4>
              Likelihood by Country
            </h4>

            <Line
              data={likelihoodData}
              options={chartOptions}
            />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;