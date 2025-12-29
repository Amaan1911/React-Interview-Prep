import React from 'react'
import { useState,useRef } from 'react';

const ToastContainer = () => {
    const timersRef = useRef({})
   

    const [toasts,setToasts]=useState([]);

    const handleClose=(id)=>{
        if(timersRef.current[id]){
            clearTimeout(timersRef.current[id]);
            delete timersRef.current[id];
        }
      setToasts((prevToast)=>{
        const filteredToast= prevToast.filter((toast)=> toast.id !== id);
        return filteredToast;

      })
    }

    const handleAdd = (message, type) => {
       const id = Date.now();
       const newToastObj = { id, message, type };
       setToasts(prev => [...prev, newToastObj]);
       timersRef.current[id] = setTimeout(() => {
         handleClose(id);
       }, 5000);

       clearTimeout(timersRef.current[id]);
    }
  return (
    <div className='container'>

        <div className="toast-container">

           {  toasts.map((toast)=>(
            <div key={toast.id} className={`toast ${toast.type}`}>
                {toast.message}
                <span style={{ cursor: "pointer"}} onClick={()=>handleClose(toast.id)}>X</span>
            </div>
           ))}  
            


            </div>


        <div className='btn-container'>
      <button onClick={()=>handleAdd("Success","success")}>Success Toast</button>
      <button onClick={()=>handleAdd("Info","info")}>Info toast</button>
      <button onClick={()=>handleAdd("Warning","warning")}>Warning toast</button>
      <button onClick={()=>handleAdd("Error","error")}>Error toast</button>
        </div>
    </div>
  )
}

export default ToastContainer
