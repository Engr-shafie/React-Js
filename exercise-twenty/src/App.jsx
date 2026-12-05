import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'hey whtsapp', completed: false },
    { id: 2, text: 'how are yu doing', completed: true },
    { id: 3, text: 'This is cool right ?', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue.trim(), completed: false },
    ]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-page min-h-screen py-12 px-4 flex items-start justify-center">
      {/* Custom theme / style gaar ah oo hal fayl ku dhex jira */}
      <style>{`
        .todo-page {
          --bg-start: #ede9fe;
          --bg-end: #e0e7ff;
          --card-bg: #ffffff;
          --btn-primary: #7c3aed;
          --btn-primary-hover: #6d28d9;
          background: linear-gradient(135deg, var(--bg-start), var(--bg-end));
        }
        .todo-btn {
          background-color: var(--btn-primary);
        }
        .todo-btn:hover {
          background-color: var(--btn-primary-hover);
        }
      `}</style>

      <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            My Todo List
          </h1>

          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add a new todo..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700"
              />
              <button
                type="submit"
                className="todo-btn px-6 py-2 text-white font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-3 p-3.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-purple-500 cursor-pointer"
                />
                <span
                  className={`flex-1 ${
                    todo.completed
                      ? 'text-gray-400 line-through'
                      : 'text-gray-700'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 px-2 py-1 text-sm font-medium text-red-600 hover:text-red-700 focus:outline-none transition-opacity cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {todos.length === 0 && (
            <p className="text-center text-gray-500 mt-6">
              No todos yet. Add some tasks above!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;