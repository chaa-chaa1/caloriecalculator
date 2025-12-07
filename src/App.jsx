import { useReducer, useRef, useMemo, useCallback } from "react";
import './App.css';
import FoodEditor from './components/FoodEditor.jsx';
import FoodList from './components/FoodList.jsx';
import TotalDisplay from './components/TotalDisplay.jsx';
import { FoodStateContext, FoodDispatchContext } from "./FoodContext.jsx";

// 임시 데이터(mock data)
const mockData = [
  {
    id: 0,
  isDone: false,
  name: "사과",
  calories: 95,
  createDate: new Date().getTime(),
  },
  {
    id: 1,
  isDone: false,
  name: "피자",
  calories: 350,
  createDate: new Date().getTime(),
  },
];

function reducer(state, action) {
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state];
    case "DELETE":
      return state.filter((item) => item.id !== action.targetId);
    default:
      return state;
  }
}

function App() {
// 데이터 상태 관리
const [foods, dispatch] = useReducer(reducer, mockData);

// 아이템의 고유 ID를 관리할 Ref
const idRef = useRef(2);

// 음식 추가 함수
const onCreate = useCallback((name, calories) =>{
  dispatch({
    type: "CREATE",
    data: {
      id: idRef.current++,
      name: name,
      calories: Number(calories),
      createdDate: new Date().getTime(),
    },
  });
}, []);

// 음식 삭제 함수
const onDelete = useCallback((targetId)=> {
  dispatch({
    type: "DELETE",
    targetId: targetId,
  });
}, []);

// 최적화를 위해 함수를 묶어서 기억해둠
const memoizedDispatches = useMemo(() => {
  return { onCreate, onDelete };
}, [onCreate, onDelete]);

// 총 칼로리 계산
const totalCalories = useMemo(() => {
  const sum = foods.reduce((acc, item) => acc + item.calories, 0);
  return sum;
}, [foods]);

  return (
    <div className='App'>
      <h1>칼로리 계산기</h1>
      <FoodStateContext.Provider value={foods}>
        <FoodDispatchContext.Provider value={memoizedDispatches}>
          <FoodEditor />
          <FoodList />
          <TotalDisplay total={totalCalories} />
        </FoodDispatchContext.Provider>
      </FoodStateContext.Provider>
    </div>
  );
}

export default App;