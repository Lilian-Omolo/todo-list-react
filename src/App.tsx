import AddToDoForm from "./components/AddToDoForm";
import Todolist from "./components/TodoLists";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./types/hooks/useTodos";

function App() {
  const {
    todos,
    addTodo,
    setTodoCompleted ,
    deleteTodo,
    deleteAllCompletedTodos
  } = useTodos()

  return (
    <main className="py-10 bg-pink-100 h-screen space-y-5 overflow-y-auto">
      <h1 className="font-bold text-3xl text-center"> Your Todos </h1>
      <div className="max-w-lg mx-auto bg-gray-100 rounded-md p-5 space-y-6">
        <AddToDoForm onSubmit={addTodo}/>
        <Todolist 
        todos={todos} 
        onCompletedChange={setTodoCompleted}
        onDelete={deleteTodo}
        />
        
      </div>
      <TodoSummary 
       todos = {todos}
       deleteAllCompleted={deleteAllCompletedTodos}
       />
    </main>
  );
}

export default App;
