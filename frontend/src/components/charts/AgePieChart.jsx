import {
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from 'recharts';
import CustomPieTooltip from './CustomPieTooltip';

const AgePieChart = ({ title, data }) => {
    const COLORS = ['#0d6efd', '#28a745', '#ffc107', '#dc3545'];

    const chartData = data.map(item => ({
        name: item.age_group,
        value: item.count
    }));

    return (
        <div className="card shadow-sm h-100 w-100 position-relative" style={{ height: '400px' }}>
            <div className="card-header d-flex justify-content-between align-items-center bg-white border-bottom">
                <h3 className="fs-5 fw-bold text-dark mb-0">{title}</h3>
            </div>
            <div className="card-body p-2 d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart margin={{ top: 40, right: 0, left: 0, bottom: 0 }}>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={120}
                                fill="#8884d8"
                                labelLine={false}
                                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomPieTooltip />} />
                            <Legend layout="horizontal" align="center" verticalAlign="bottom" wrapperStyle={{ paddingTop: '25px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="text-secondary">No Age Data Available</div>
                )}
            </div>
        </div>
    );
};

export default AgePieChart;