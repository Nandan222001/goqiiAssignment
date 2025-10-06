const ResponsiveContainer = ({ width = '100%', height = '100%', children }) => {
    return (
        <div style={{ width, height }}>
            {children}
        </div>
    );
};

export default ResponsiveContainer;