import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

interface TodoListProps {
    todos: Todo[];
    onCompletedChange: (id: number, completed: boolean) => void;
    onDelete: (id: number) => void;
}

export default function Todolist({
todos,
onCompletedChange,
onDelete
}: TodoListProps) {
    const todoSorted = todos.sort ((a,b) => {
        if (a.completed === b.completed){
            return b.id - a.id;
        }
        return a.completed ? 1: -1
    })
    return(
        <div className="space-y-2">
          {todos.map((todo) =>(
            <TodoItem 
            key={todo.id}
            todo={todo} 
            onCompletedChange={onCompletedChange}
            />
          ))}
        </div>
    )
}






