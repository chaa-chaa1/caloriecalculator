import { useState, useRef, useContext } from "react";
import { FoodDispatchContext } from "../FoodContext";
import "./FoodEditor.css";

const FoodEditor = () => {
  const { onCreate } = useContext(FoodDispatchContext);

  const [input, setInput] = useState({
    name: "",
    calories: "",
  });

  const nameInputRef = useRef();

  const onChangeInput = (e) => {
    let value = e.target.value;
    let name = e.target.name;

    if (name === "calories") {
      if (value < 0) return; 
    }

    setInput({
      ...input,
      [name]: value,
    });
  };

  const onSubmit = () => {
    if (input.name === "") {
      nameInputRef.current.focus();
      return;
    }

    onCreate(input.name, input.calories);

    setInput({
      name: "",
      calories: "",
    });
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13) {
      onSubmit();
    }
  };

  return (
    <div className="FoodEditor">
      <h2>오늘의 칼로리</h2>
      <div>
        <input
          ref={nameInputRef}
          name="name"
          value={input.name}
          onChange={onChangeInput}
          onKeyDown={onKeyDown}
          placeholder="음식 이름 (예: 사과)"
        />
        <input
          name="calories"
          value={input.calories}
          onChange={onChangeInput}
          type="number"
          min={0}
          onKeyDown={onKeyDown}
          placeholder="칼로리 (kcal)"
        />
        <button onClick={onSubmit}>추가</button>
      </div>
    </div>
  );
};

export default FoodEditor;