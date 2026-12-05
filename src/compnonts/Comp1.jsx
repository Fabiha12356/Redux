 import { useSelector,useDispatch } from "react-redux";
 import { incremeant,decrement,reset,user } from "../Features/counter/counterSlice";


 import React from 'react'
 
 const Comp1 = () => {

    const useselect = useSelector(state => state.counter.value)
    const dispatch = useDispatch()
   return (
     <>
     <h1>{useselect}</h1>
     <h1>Areeba</h1>
     <button onClick={()=> dispatch(incremeant())}>Add</button>
     <button onClick={()=> dispatch(decrement())}>Sub</button>
     <button onClick={()=> dispatch(reset())}>set</button>
     <button onClick={()=> dispatch(user())}>set</button>
     </>
   )
 }
 
 export default Comp1