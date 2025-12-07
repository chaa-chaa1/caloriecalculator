import { useContext } from "react";
import { FoodStateContext } from "../FoodContext.jsx";
import FoodItem from "./FoodItem.jsx";
import './FoodList.css';

const FoodList = () => {
    const foods = useContext(FoodStateContext);

    return (
        <div className="FoodList">
            <h2>음식목록</h2>
            <div>
                {foods.map((item) => (
                    <FoodItem key={item.id} {...item} />
                ))}
            </div>
        </div>
    );
};

export default FoodList;