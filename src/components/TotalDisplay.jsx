import "./TotalDisplay.css";

const TotalDisplay = ({ total }) => {
    return (
        <div className="TotalDisplay">
            <h3>총 섭취 칼로리</h3>
            <div className="total-value">{total} kcal</div>
        </div>
    );
};

export default TotalDisplay;