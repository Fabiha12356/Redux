import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment,decrement, } from '../redux/counterSlice'

const Comp2 = () => {
      const select = useSelector(state => state.count.value)
    const dispatch = useDispatch()
  return (
   <>
    <div>{select}</div>
    <button onClick={()=> dispatch(increment())}>increase</button>
    <button onClick={()=> dispatch(decrement())}>decrease</button>
   </>
  )
}

export default Comp2