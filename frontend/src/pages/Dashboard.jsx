import React, { useState } from 'react';
import Layout from "../layout/Layout";
import DataBarChart from "../components/charts/DataBarChart";
import Cards from '../components/common/Cards';

const initialGenderData = [
  { month: 'Jan', Male: 4200, Female: 3500 },
  { month: 'Feb', Male: 3500, Female: 4800 },
  { month: 'Mar', Male: 2500, Female: 6100 },
  { month: 'Apr', Male: 3800, Female: 4000 },
  { month: 'May', Male: 2200, Female: 5100 },
  { month: 'Jun', Male: 3100, Female: 4500 },
  { month: 'Jul', Male: 4500, Female: 5800 },
];

const genderBarConfig = [
  { key: 'Male', name: 'Male Users', fill: '#3b82f6' },
  { key: 'Female', name: 'Female Users', fill: '#ec4899' },
];


function Dashboard() {

    const [genderData, setGenderData] = useState(initialGenderData);

    const updateGenderData = () => {
        const newData = initialGenderData.map(item => ({
            ...item,
            Male: Math.floor(item.Male * (0.9 + Math.random() * 0.2)),
            Female: Math.floor(item.Female * (0.9 + Math.random() * 0.2)),
        }));
        setGenderData(newData);
    };

  return (
    <Layout>
      <div className="container-fluid"> 
        <h2 className="mb-4">Dashboard</h2>

        <div className="row g-3 mb-4"> 
          <Cards value="1,234" name="Total Users" color="primary" />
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
                updateFunction={updateGenderData}
              />
            </div>
             <div className="col-lg-6"> 
                <div className="card shadow-sm h-100 bg-light-subtle d-flex align-items-center justify-content-center" style={{ height: '384px' }}>
                    <div className="card-body text-secondary fw-medium">
                        Other Chart Placeholder (col-lg-6)
                    </div>
                </div>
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
