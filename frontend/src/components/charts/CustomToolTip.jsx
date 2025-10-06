const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      // Bootstrap 5 classes for card/tooltip styling
      <div className="p-3 bg-white border shadow-lg rounded text-sm"> 
        <p className="fw-semibold text-primary mb-1">{`${label}`}</p>
        {payload.map((p, index) => (
          <p key={index} style={{ color: p.color }} className="text-sm">
            {`${p.name}: ${p.value.toLocaleString()}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;