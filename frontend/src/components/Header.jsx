import Sidebar from "../components/Sidebar";


function Header({ toggleSidebar }) {
  return (
    <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3">
      <div className="container-fluid">
        <button
          className="btn btn-outline-secondary d-lg-none me-2"
          type="button"
          onClick={toggleSidebar}
        >
          ☰
        </button>

        <a className="navbar-brand fw-bold" href="/">
          My App
        </a>

        <div className="d-flex align-items-center ms-auto">
          <span className="me-3">Hello, Nandan</span>
          {/* <img
            src=""
            alt="User Avatar"
            className="rounded-circle"
            style={{ width: '35px', height: '35px' }}
          /> */}
        </div>
      </div>
    </header>
  );
}

export default Header;
