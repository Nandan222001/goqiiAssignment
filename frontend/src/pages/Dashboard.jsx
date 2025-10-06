import React, { useState,useEffect } from 'react';

import Layout from "../layout/Layout";
import DataBarChart from "../components/charts/DataBarChart";
import CommonChart from "../components/charts/CommonChart";
import AgePieChart  from "../components/charts/AgePieChart";
import Cards from '../components/common/Cards';
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "../context/dashboardSlice";

const genderBarConfig = [
  { key: 'Male', name: 'Male Users', fill: '#3b82f6' },
  { key: 'Female', name: 'Female Users', fill: '#ec4899' },
];


function Dashboard() {
  const dispatch = useDispatch();
  const { summary, loading, error } = useSelector((state) => state.dashboard);
  const [genderData, setGenderData] = useState([]);
  const [ageData, setAgeData] = useState([]);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  useEffect(() => {
    if (summary?.gender_data) {
      setGenderData(summary.gender_data);
    }
    if (summary?.age_data) {
      setAgeData(summary.age_data);
    }
  }, [summary]);

const genderCategories = genderData.map(item => item.month);

// Transform age data for pie chart
const ageSeries = ageData.map(item => ({ name: item.age_group, y: item.count }));
console.log("ageSeries");
console.log(ageSeries);
  if (loading) {
      return (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center" 
                style={{ backgroundColor: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)', zIndex: 1050 }}>
              
              <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-white mt-3">Loading dashboard...</p>
          </div>
      );
  }
  if (error) return <p>Error: {error}</p>;
  if (!summary) return <p>No data available</p>;

  return (
    <Layout>
      <div className="container-fluid">
        <h2 className="mb-4">Dashboard</h2>

        <div className="row g-3 mb-4">
          <Cards value={summary.total_users} name="Total Users" color="primary" />
          <Cards value="567" name="Active Sessions" color="success" />
          <Cards value="89" name="Pending Tasks" color="warning" />
          <Cards value="12" name="Alerts" color="danger" />
        </div>

        <div className="row g-3 mb-4">
          <h2 className="mb-0">Charts</h2>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-lg-6">
            <DataBarChart 
              title="Monthly User Signups by Gender"
              data={genderData}
              barSeries={genderBarConfig}
              
            />
          </div>
          <div className="col-lg-6">
            <AgePieChart 
                title="Age Distribution"
                data={ageData}
              />
          </div>
          <div className="col-lg-6">
            
          <CommonChart
            chartType="bar"
            titleText="Monthly User Signups by Gender"
            seriesData={genderData.map(item => ({
              name: item.month,
              y: item.Male + item.Female,
            }))}
            categories={genderCategories}
          />
        </div>
          <div className="col-lg-6">
            <CommonChart
              chartType="bar"
              titleText="Age Distribution"
              seriesData={ageData.map(item => ({
                name: item.age_group,
                y: item.count
              }))}
            />
          </div>

        </div>

        <div className="card shadow-sm">
          <div className="card-header bg-white">
            <h5 className="mb-0">Recent Activity</h5>
          </div>
          <div className="card-body p-0">
            <div className="list-group list-group-flush">
              <div className="list-group-item">
                <div className="d-flex w-100 justify-content-between">
                  <h6 className="mb-1">New user registered</h6>
                  <small>3 mins ago</small>
                </div>
                <p className="mb-1">John Doe created a new account</p>
              </div>
              <div className="list-group-item">
                <div className="d-flex w-100 justify-content-between">
                  <h6 className="mb-1">Report generated</h6>
                  <small>25 mins ago</small>
                </div>
                <p className="mb-1">Monthly sales report has been completed</p>
              </div>
              <div className="list-group-item">
                <div className="d-flex w-100 justify-content-between">
                  <h6 className="mb-1">System update</h6>
                  <small>1 hour ago</small>
                </div>
                <p className="mb-1">Database backup completed successfully</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}


export default Dashboard;
