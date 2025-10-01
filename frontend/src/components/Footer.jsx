import Sidebar from "../components/Sidebar";


function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-4 text-md-start mb-2 mb-md-0">
            <small>&copy; 2025 My App. All rights reserved.</small>
          </div>
          <div className="col-md-4 mb-2 mb-md-0">
            <a href="#privacy" className="text-white-50 text-decoration-none me-3">Privacy</a>
            <a href="#terms" className="text-white-50 text-decoration-none me-3">Terms</a>
            <a href="#contact" className="text-white-50 text-decoration-none">Contact</a>
          </div>
          <div className="col-md-4 text-md-end">
            <small>Version 1.0.0</small>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
