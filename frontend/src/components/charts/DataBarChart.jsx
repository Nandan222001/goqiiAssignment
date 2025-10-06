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
const DataBarChart = ({ title, data, barSeries }) => {
  
  return (
    <div className="card shadow-sm h-100 w-100 position-relative" style={{ height: '384px' }}>
      <div className="card-header d-flex justify-content-between align-items-center bg-white border-bottom">
        <h3 className="fs-5 fw-bold text-dark mb-0">
          {title}
        </h3>
      </div>

      <div className="card-body p-0" style={{ height: '324px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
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
