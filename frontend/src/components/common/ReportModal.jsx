import React from 'react';
import { PDFViewer, pdf } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import ReportPDF from './ReportPDF';

const ReportModal = ({ isOpen, onClose, reportData, startDate, endDate }) => {
  if (!isOpen || !reportData || Object.keys(reportData).length === 0) return null;

  const handleDownload = async () => {
    if (!reportData) return;

    const blob = await pdf(
      <ReportPDF
        reportData={reportData}
        startDate={startDate}
        endDate={endDate}
      />
    ).toBlob();

    saveAs(blob, 'report.pdf');
  };

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Report Preview</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="d-flex justify-content-end mb-3">
              <button className="btn btn-primary" onClick={handleDownload} disabled={!reportData}>
                <i className="bi bi-download"></i> Download
              </button>
            </div>
            <div style={{ height: '70vh', border: '1px solid #ccc' }}>
              <PDFViewer width="100%" height="100%">
                {reportData && <ReportPDF reportData={reportData} startDate={startDate} endDate={endDate} />}
              </PDFViewer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
