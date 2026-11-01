import { useReducer, useState } from "react";

let initialState = [];

let reduce = (state, action) => {

    switch(action.type) {
        case 'add':
            return[...state, action.payload]
        case 'toggle':
            return state.map((todo) => todo.id === action.payload ? {...todo, completed: !todo.completed} : todo)
        case 'delete':
            return state.filter((todo) => todo.id !== action.payload)
        default:
            return state;
    }

}


let TodoApp = () => {

    let [state, dispatch] = useReducer(reduce, initialState)

    let [text, setText] = useState('')

    let handleAdd = () => {
        if(text.trim()) {
            let newTodo = {
                id: Date.now(),
                text,
                completed: false
            }
            dispatch({type: 'add' , payload: newTodo})
            setText('')
        }
    }

    return(
        <div>

            <h2>Todo App</h2>
            <input 
                type="text"   
                value={text} 
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter a new todo"
            />
            <button onClick={handleAdd}>Add</button>
            <ul>

                {
                    state.map((todo) => (
                        <li key={todo.id}>
                            <span>{todo.text}</span>
                            <button onClick={() => dispatch({type: 'delete', payload: todo.id})}>Delete</button>
                        </li>
                    ))
                }

            </ul>

        </div>
    )
}

export default TodoApp;