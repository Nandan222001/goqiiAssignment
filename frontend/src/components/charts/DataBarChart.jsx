import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import CustomTooltip from './CustomToolTip';
const DataBarChart = ({ title, data, barSeries, updateFunction }) => {
  
  return (
    // Added position: relative to ensure inner elements are positioned correctly
    <div className="card shadow-sm h-100 w-100 position-relative" style={{ height: '384px' }}>
      <div className="card-header d-flex justify-content-between align-items-center bg-white border-bottom">
        <h3 className="fs-5 fw-bold text-dark mb-0">
          {title}
        </h3>
        {updateFunction && (
            <button
            onClick={updateFunction}
            // Converted button classes to Bootstrap primary button
            className="btn btn-primary btn-sm shadow-sm"
            aria-label="Refresh Data"
            >
            Refresh Data
            </button>
        )}
      </div>

      {/* **FIX:** Set an explicit pixel height for the chart container. 
          The card header is roughly 60px, so 384px - 60px = 324px for the body. */}
      <div className="card-body p-0" style={{ height: '324px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            // Adjusted left margin slightly to account for YAxis labels
            margin={{ top: 10, right: 0, left: 0, bottom: 0 }} 
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            
            <XAxis 
              dataKey="month"
              stroke="#374151" 
              padding={{ left: 15, right: 15 }} 
              fontSize={11}
            />
            
            <YAxis 
              stroke="#374151" 
              // Tick formatter moved slightly to ensure visibility when margin is reduced
              tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`} 
              fontSize={11}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend 
                wrapperStyle={{ paddingTop: '10px' }} 
                iconType="circle" 
                iconSize={10}
            />
            
            {barSeries.map((series, index) => (
                <Bar 
                    key={index}
                    dataKey={series.key} 
                    fill={series.fill}
                    name={series.name} 
                    radius={[5, 5, 0, 0]} 
                    barSize={15}
                />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DataBarChart;
