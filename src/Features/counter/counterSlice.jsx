  import { createSlice } from "@reduxjs/toolkit";


  const initialState ={
    value : 0
  }

  export const  counterSlice = createSlice({
    name : "counter",
    initialState,

reducers:{
    incremeant: (state)=>{
      state.value += 1;
    },
  

    decrement : (state)=>{
        state.value -= 1;
    }, 

    reset : (state)=>{
        state.value = 0
    },
    user : ()=>{
        state.value = "fabiha"
    }
}


  });

  export const {incremeant,decrement,reset,user} = counterSlice.actions;


  export default counterSlice.reducer