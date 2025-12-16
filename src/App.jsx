import { useEffect, useState } from 'react';


function App(){
  const [todo, setTodo] = useState([]);
const [title, setTitle] = useState(''); 


const fetchTodos = async () => {
const res = await fetch('http://localhost:3000');
const data = await res.json();
setTodo(data);
};


useEffect(() => {
fetchTodos();
}, []);


const addTodo = async () => {
await fetch('http://localhost:3000', {
method: 'POST',
headers: {
'Content-Type': 'application/json'
},
body: JSON.stringify({ title })
});
setTitle('');
fetchTodos();
};


const updateTodo = async (todo) => {
await fetch(`http://localhost:3000/${todo.id}`, {
method: 'PUT',
headers: {
'Content-Type': 'application/json'
},
body: JSON.stringify({
title: todo.title,  
completed: !todo.completed
})
});
fetchTodos();
};


const deleteTodo = async (id) => {
await fetch(`http://localhost:3000/${id}`, {
method: 'DELETE'
});
fetchTodos();
};


return (
<div style={{ padding: 20 }}>
<h2>TODO App</h2>


<input
value={title}
onChange={e => setTitle(e.target.value)}
placeholder="New Todo"
/>
<button onClick={addTodo}>Add</button>


<ul>
{todo.map(todo => (
<li key={todo.id}>
<span
style={{
textDecoration: todo.completed ? 'line-through' : 'none'
}}
>
{todo.title}
</span>
<button onClick={() => updateTodo(todo)}>Toggle</button>
<button onClick={() => deleteTodo(todo.id)}>Delete</button>
</li>
))}
</ul>
</div>
);}



export default App;

