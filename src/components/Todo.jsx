import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo } from "../store/slices/todoSlice";

const Todo = () => {
  const [inputValue, setInputValue] = useState("");
  const tasks = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (inputValue.trim() !== "") {
      dispatch(addTodo(inputValue));
      setInputValue("");
    }
  };

  return (
    <div className="bg-white text-gray-800">
      <h2>Todo list</h2>

      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          placeholder="Новая задача"
          className="border text-black"
        />
        <button onClick={handleAddTodo} className="bg-blue-500 text-white">
          Добавить
        </button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} className="text-gray-700">
            {task}
          </li>
        ))}
        {tasks.length === 0 && <p className="text-gray-400">Задач пока нет</p>}
      </ul>
    </div>
  );
};

export default Todo;
