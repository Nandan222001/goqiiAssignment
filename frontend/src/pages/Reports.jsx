import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Layout from "../layout/Layout";
import Dropdown from "../components/common/Dropdown";
import ReportModal from "../components/common/ReportModal";
import { fetchReport } from "../context/reportSlice";
import { fetchDivisions } from "../context/divisionSlice";

const Reports = () => {
  const dispatch = useDispatch();
  const { list: divisions, loading: divisionsLoading } = useSelector((state) => state.divisions);
  const { data: reportData, loading: reportLoading } = useSelector((state) => state.report);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedDivisions, setSelectedDivisions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
    dispatch(fetchDivisions());
  }, [dispatch]);

  const handleDivisionChange = (selectedValues) => setSelectedDivisions(selectedValues);

  const handleGenerateReport = async () => {
    if (!startDate || !endDate ) return;

    await dispatch(fetchReport({ startDate, endDate, divisions: selectedDivisions }));
    setShowModal(true);
  };

  return (
    <Layout>
      <div className="card p-4">
        <h2 className="mb-4">Generate Reports</h2>
        <div className="row g-3 align-items-end">
          <div className="col-md-3">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Division</label>
            <Dropdown
              options={divisions.map((d) => ({ value: d.areaId, label: d.areaName }))}
              onSelectionChange={handleDivisionChange}
              disabled={divisionsLoading}
              // className="form-control"
            />
          </div>
          <div className="col-md-2">
            <button
              className="btn btn-primary w-100"
              onClick={handleGenerateReport}
              disabled={reportLoading || divisionsLoading}
            >
              {reportLoading ? "Generating..." : "Generate"}
            </button>
          </div>
        </div>
      </div>

      {reportData && (
        <ReportModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          reportData={reportData}
          startDate={startDate}
          endDate={endDate}
        />
      )}
    </Layout>
  );
};

export default Reports;