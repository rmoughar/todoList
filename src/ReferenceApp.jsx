//import { useState } from 'react'
import { useState } from 'react';
import './App.css'

function AddTodos({todos, setTodos}){
  const [inputText, setInputText] = useState('');

  return(
    <div>
      <p>Add Task</p>
      
      <input 
        type='text' 
        placeholder='task'
        onChange={e => setInputText(e.target.value)}
      />
      <button
      onClick={() => {
        setTodos([...todos, {id: Date.now(), task: inputText, completed: false}])
      }}
      >Add</button>
    </div>
  )

}

function ListTodos({todos, setTodos}){
  const [editID, setEditId] = useState(null);
  const [editResult, setEditResult] = useState('');

  function deleteTodo(todos, id, setTodos){
  if(confirm("Delete this task?")){
    setTodos(todos.filter(item => item.id != id));
    }
  }

  function confirmEdit(){
    
  }

  return(
    <>
      {todos.map(todo => (
          <li className={todo.completed ? 'completed' : 'uncomplete'} key={todo.id}>
            {todo.id === editID ? 
          <>
            <input type='text' defaultValue={todo.task} onChange={e => setEditResult(e.target.value)}></input>
            <button onClick={() => 
            {setEditId(null);
            setTodos(prevTodos =>
              prevTodos.map(edit => 
                edit.id === editID ?
                {...edit, task:editResult}
                : edit))
              }
            }
              >Confirm</button>
            <button onClick={() => setEditId(null)}>Cancel</button>
          </> 
          : todo.task}
            
            <button
              className='delete'
              onClick={() => deleteTodo(todos, todo.id, setTodos)}
            >Delete</button>
            
            <button
              onClick={() => {setEditId(todo.id); setEditResult(todo.task)}}
            >Edit</button>
            <button
              onClick={() => setTodos(prevTodos => 
                prevTodos.map(toggle => 
                  toggle.id === todo.id ? 
                  {...toggle, completed: !toggle.completed} 
                  : toggle))}
            >Toggle</button>
          </li>
          
        ))}
    </>
  )
}




function App() {
  const [todos, setTodos] = useState([]);
  
  
  return (
    <> 
      <AddTodos todos={todos} setTodos={setTodos}></AddTodos>
      <ListTodos todos={todos} setTodos={setTodos}></ListTodos>

    </>
  )
}

export default App