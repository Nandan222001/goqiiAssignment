const colorMap = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
};

const Cards = ({ value, name, color }) => (
    <div className="col-sm-6 col-lg-3 mb-3"> 
        <div className={`card text-white shadow-sm h-100 ${colorMap[color] || 'bg-secondary'}`}>
            <div className="card-body">
                <p className="fs-3 fw-bold mb-0">{value}</p>
                <p className="text-sm opacity-90 mt-1">{name}</p>
            </div>
        </div>
    </div>
);
export default Cards