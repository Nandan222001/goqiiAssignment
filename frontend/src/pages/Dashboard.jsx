import Layout from "../layout/Layout";

function Dashboard() {
  return (
    <Layout>
      <div className="container-fluid">
        <h2 className="mb-4">Dashboard</h2>

        {/* Sample Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-primary">1,234</h5>
                <p className="card-text text-muted">Total Users</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-success">567</h5>
                <p className="card-text text-muted">Active Sessions</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-warning">89</h5>
                <p className="card-text text-muted">Pending Tasks</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-danger">12</h5>
                <p className="card-text text-muted">Alerts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card shadow-sm">
          <div className="card-header bg-white">
            <h5 className="mb-0">Recent Activity</h5>
          </div>
          <div className="card-body">
            <div className="list-group">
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
