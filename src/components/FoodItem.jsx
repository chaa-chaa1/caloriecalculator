import React from 'react';
import { useContext } from 'react';
import './FoodItem.css';
import { FoodDispatchContext } from '../FoodContext';

const FoodItem = React.memo(({ id, name, calories }) => {

    const { onDelete } = useContext(FoodDispatchContext);

    const onClickDelete = () => {
        onDelete(id);
    };

    return (
        <div className="FoodItem">
            <div className='content'>{name}</div>
            <div className='calories'>{calories} kcal</div>
            <button onClick={onClickDelete}>삭제</button>
        </div>
    );
});

export default FoodItem;