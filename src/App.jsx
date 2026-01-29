import React, { useState } from 'react'

const App = () => {

  const [TaskName, setTaskName] = useState('')
  const [TaskDetails, setTaskDetails] = useState('')
  const [Task, setTask] = useState([])

  const formhandler = (e)=>{
    e.preventDefault()
    console.log(TaskName,TaskDetails)
    const copyTask = [...Task]
    copyTask.push({TaskName, TaskDetails})
    setTask(copyTask)
    console.log(copyTask)
    setTaskName('')
    setTaskDetails('')
  }
  const deletenote = (idx)=>{
    const copyTask = [...Task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  return (
    <div className='min-h-screen bg-black text-white lg:flex'>
      <form action="" onSubmit={(e)=>{
        formhandler(e)
      }} className='flex items-start p-10 gap-4 lg:w-1/2 flex-col'>
        <input 
        type="text" 
        placeholder='Enter Task Heading' 
        className='p-3 bg-gray-500 rounded w-full flex font-medium border-2 outline-none '
        onChange={(e)=>{setTaskName(e.target.value)}}
        value={TaskName}/>
        <textarea 
        name="" 
        id="" 
        placeholder='Enter Task Details' 
        className='p-3 bg-gray-500 rounded w-full flex items-start h-32 font-medium flex-row border-2 outline-none'
        onChange={(e)=>{setTaskDetails(e.target.value)}}
        value={TaskDetails}></textarea>
        <button className='bg-white text-black  font-medium w-full outline-none rounded active:scale-95'>Add</button>
      </form>
      <div className='p-10 lg:w-1/2 lg:border-l-2'>
      <h1 className='text-5xl font-bold flex justify-center' >Recent Notes</h1>
      <div className='flex flex-wrap gap-5 mt-6 overflow-auto'>
        {Task.map(function(elem,idx){
          return(
            <div key={idx} className='flex justify-between flex-col items-start realtive h-52 w-40 rounded-2xl bg-cover bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)] text-black p-4'>
              <h3 className='leading-tight text-xl font-bold'>{elem.TaskName}</h3>
              <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.TaskDetails}</p>
              <button onClick={()=>{
                deletenote(idx)
              }}className='p-1 font-bold bg-red-500 text-white rounded w-full mt-20 active:scale-95'>Delete</button>
            </div>
          )
        })}
      </div>
      </div>
    </div>
  )
}

export default App
