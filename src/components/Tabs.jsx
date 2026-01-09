import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
    const tabs = ['photos','videos','gif']
    const dispatch = useDispatch()
    
    const activeTab = useSelector((state)=>
        state.search.activeTab
    )
  return (
    <div className='p-10 flex gap-10'>
        {tabs.map((elem , idx)=>{
            return <button key={idx} className={`${activeTab == elem ?'bg-amber-600' : 'bg-blue-700'}  px-4 py-2 rounded-sm cursor-pointer active:scale-97`}  onClick={()=>{
                dispatch(setActiveTab(elem))
            }} >{elem}</button>
        })}
    </div>
  )
}

export default Tabs
