//import { useState } from 'react'
import { useState, useEffect } from 'react';
import './App.css'

function AddTodos({todos, setTodos}){
  const [inputText, setInputText] = useState('');

  function handleSubmit(e){
    e.preventDefault();
    if(inputText !== ''){
      setTodos([...todos, {id: Date.now(), task: inputText, completed: false}])
      setInputText('')
    }
    else{
      alert('Please Enter a Task');
    }
    
  }

  return(
    <>
      <p>Add Task</p>
      
      <form onSubmit={handleSubmit}>
        <input 
          type='text' 
          placeholder='Task'
          value={inputText}
          onChange={e => setInputText(e.target.value)}
        />

        <button type='submit'>Add</button>

        <button 
        type='button'
        onClick={() => {
          if(confirm("Clear All?")){
            setTodos([]);
          }
        }}
      >Clear</button>

      </form>

      
    </>
  )

}

function ListTodos({todos, setTodos}){
  const [editID, setEditId] = useState(null);
  const [editResult, setEditResult] = useState('');

  function deleteTodo(id){
  if(confirm("Delete this task?")){
    setTodos(todos.filter(item => item.id != id));
    }
  }

  function confirmEdit(e){
    e.preventDefault()
    setEditId(null);

    setTodos(prevTodos =>
      prevTodos.map(edit => 
        edit.id === editID ?
        {...edit, task:editResult}
        : edit))
  }

  return(
    <>
      {todos.map(todo => (
          <li className={todo.completed ? 'completed' : 'uncomplete'} key={todo.id}>
            {todo.id === editID ? 
          <form onSubmit={confirmEdit}>
              <input type='text' 
              value={editResult} 
              onKeyDown={(e) => {
                if(e.key === 'Escape'){
                  setEditId(null);
                }
              }}
              onChange={e => setEditResult(e.target.value)}></input>
              <button type='submit'>Confirm</button>
              <button type='button' onClick={() => setEditId(null)}>Cancel</button>
            </form>
          : todo.task}
            

            
            <button
              className={`${editID !== null ? 'hide' : ''}`}
              onClick={() => deleteTodo(todo.id)}
            >Delete</button>
            
            <button
              className={editID !== null ? 'hide' : ''}
              onClick={() => {setEditId(todo.id); setEditResult(todo.task)}}
            >Edit</button>
            
            <button
              className={editID !== null ? 'hide' : ''}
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
  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("todos")) || []);
  const [search, setSearch] = useState('')
  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])

  return (
    <div> 
      <div className='add-todos'>
        <AddTodos todos={todos} setTodos={setTodos}></AddTodos>
      </div>
      
      <div className='search-bar'>
        <input type='text' placeholder='Search' value={search} onChange={e => setSearch(e.target.value)}></input>
        <button onClick={() => setSearch('')}>Clear</button>
      </div>

      <ul className='list-todos'>
        <ListTodos todos={todos.filter(todo => todo.task.toLowerCase().includes(search.toLowerCase()))} setTodos={setTodos}></ListTodos>
      </ul>
    </div>
  )
}

export default App