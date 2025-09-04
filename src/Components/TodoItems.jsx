import React, { useEffect, useState } from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import delect from '../assets/delete.png'


const TodoItems = ({text,id,isComplete,deleteTodo,toggle,updateTodo}) => {
  
    const [isEditing,setIsEditing] = useState(false);
    const[editText,setEditText] = useState(text);

    useEffect(()=>{
        if(!isEditing){
            setEditText(text);
        }
    },[text,isEditing])

    const handleSave =() =>{
        const trimmed = editText.trim();
        if(trimmed !== ""){
            updateTodo(id,trimmed);

        }else{
            setEditText(text)
        }
        setIsEditing(false);
    };
    
    const handleCancel = () => {
        setEditText(text);   // reset to original text
        setIsEditing(false); // back to normal mode
  };

    return (
    <div className='flex items-center my-3 gap-2'>
        <div onClick={()=>{toggle(id)}} className='flex flex-1 items-center cursor-pointer'>
            <img src={isComplete ? tick : not_tick} alt="" className='w-7'/>
            
            {isEditing ? (
                <input value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) =>{
                     if(e.key === "Enter") handleSave();
                     if(e.key === "Escape") handleCancel();
                }}
                className='ml-4 text-[17px] border-b border-gray-400 outline-none bg-transparent flex-1'
                autoFocus
                />
            ):(
                <p onDoubleClick={()=>setIsEditing(true)}
                className={`ml-4 text-[17px] text-slate-700 truncate max-w-xs ${
                    isComplete ? "line-through decoration-slate-500" : ""
                }`}
                >
                    {text}
                </p>
            )}
           
        </div>

        <button onClick={()=> deleteTodo(id)}
            className="bg-transparent border-0 p-0 cursor-pointer"
            aria-label='delete task'
        >
            <img src={delect}
             alt="Delete" 
             className='w-3.5 hover:scale-110 transition-transform'/>
        </button>
        

    </div>
  )
}

export default TodoItems
