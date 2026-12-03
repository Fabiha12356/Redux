import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment } from '../redux/counterSlice'

const Comp1 = () => {
    const select = useSelector(state => state.count.value)
    const dispatch = useDispatch()
  return (
   <>
    <div>{select}</div>
    <button onClick={()=> dispatch(increment())}>increase</button>
   </>
  )
}

export default Comp1