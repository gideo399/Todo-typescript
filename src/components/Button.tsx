import React from 'react';
import { FaCheckCircle, FaTrash } from "react-icons/fa"

type TodoProp = {
    todo:{
        id:number;
        text:string;
        completed:boolean;
    };
    completeTodo: (id:number) =>void;
    };
const Button = ({todo, completeTodo} : TodoProp) => {
    return (
        <div>
                 <div className="bg-purple-800 p-2 rounded-md flex justify-between items-center my-4 text-white ">
                  <p className={`${todo.completed === true ? "line-through" : ""}` }>{todo.text}</p>
                  <div  className="flex items-center gap-2 cursor-pointer">
                    <FaCheckCircle className="hover:text-gray-200 " onClick={() => completeTodo(todo.id) }/>
                    <FaTrash className="hover:text-gray-200 "/> 
                  </div>

                </div>
        </div>
    );
}

export default Button;
