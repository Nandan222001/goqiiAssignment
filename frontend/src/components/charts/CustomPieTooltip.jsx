const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];

    const value = data.value ?? 0;
    const name = data.name ?? '';
    const percent = data.percent ? (data.percent * 100).toFixed(1) : null;
    const color = data.fill || data.color || '#000';

    return (
      <div className="p-2 bg-white border shadow-sm rounded text-sm">
        <p className="mb-0 fw-semibold" style={{ color }}>
          {percent !== null
            ? `${name}: ${value} (${percent}%)`
            : `${name}: ${value}`}
        </p>
      </div>
    );
  }
  return null;
};

export default CustomPieTooltip;
