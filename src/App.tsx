import { useState } from "react";
import { dummyData } from "./data/todos";
import AddToDoForm from "./components/AddToDoForm";
import Todolist from "./components/TodoLists";

function App() {
  const [todos, setTodos] = useState(dummyData)

  function setToDoCompleted(id:number,completed:boolean) {
    setTodos((prevTodos) => 
      prevTodos.map((todo) => (todo.id === id ? {...todo, completed} : todo))  
    );
  }

  function addTodo(title:string) {
    setTodos((prevTodos) => [
      {
        id: prevTodos.length +1,
        title,
        completed:false,
      },
      ...prevTodos  
    ])

  }

  return (
    <main className="py-10 bg-red-50 h-screen space-y-5">
      <h1 className="font-bold text-3xl text-center"> Your Todos </h1>
      <div className="max-w-lg mx-auto bg-gray-40 rounded-md p-5 space-y-6">
        <AddToDoForm onSubmit={addTodo}/>
        <Todolist todos={todos} onCompletedChange={setToDoCompleted} />
        
      </div>
    </main>
  );
}

export default App;
