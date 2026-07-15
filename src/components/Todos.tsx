import { FaCheckCircle, FaTrash } from "react-icons/fa";
import React, { useState } from "react";
import Button from "./Button";

type Todos = {
  id: number;
  text: string;
  completed: Boolean;
};

export default function Todos() {
  const [input, setInput] = useState<string>("");
  const [todos, setTodos] = useState<Todos[]>([]);

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodos = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodos]);

    setInput("");
  };
  

  const completeTodo = (id: number) =>{
    console.log(id);
    setTodos(todos.map((todo) =>
      todo.id === id ? {...todo,completed:true} : todo
    )
  );

  };

  return (
    <div className="bg-purple-950 p-2  min-h-screen flex justify-center items-center">
      <div className="max-w-[500px] w-[90%] bg-slate-900 p-4 rounded-md shadow-md ">
        <h1 className="text-center text-white text-2xl">Todos of the Day </h1>
        <div className="flex gap-2  justify-center my-8  ">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text "
            placeholder="Add Todo"
            className=" flex-[3] border-2 outline-none border-gray-500  text-white placeholder-gray-500 p-2 rounded-md focus:border-white "
          />
          <button
            onClick={addTodo}
            className="flex-[1] bg-purple-800 cursor-pointer rounded-md text-sm hover:bg-purple-900 text-white "
          >
            Add Todo
          </button>
        </div>
        <div>
          <h1 className="text-center text-white text-2xl">Add Todo</h1>

          {todos.map((todo) => {
            return <Button key={todo.id} todo ={todo} completTodo={completeTodo} />;
          })}
        </div>
      </div>
    </div>
  );
}
