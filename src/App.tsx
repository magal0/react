// import { useRef, useState } from 'react'

// const App = () => {
//   let inpRef=useRef(null)
//   let [str,setStr]=useState("")

//   return (
//     <div>
//       <button onClick={()=>setStr(inpRef.current.value)}>click</button>
//       <button onClick={()=>inpRef.current.focus()}>focus</button>
//       <h1>{str}</h1>
//       <input type="text" ref={inpRef} />
//     </div>
//   )
// }

// export default App




import { act, useReducer } from 'react'

export const initialState ={
  value:0,
  data:[{id:1,name:'Ahmad',statuse:false}]
}

export function reduser(state,action) {
  if(action.key=='delete'){
    return {data:state.data.filter((el) => el.id !=action.value)}
  }
  if(action.key=='edit'){
    return {data:state.data.map((el)=>el.id==action.value.id?action.value:el)}
  }
  if(action.key=='add'){
    return {data:[...state.data,action.value]}
  }
  return state
}

const App = () => {
  const [state,dispatch]=useReducer(reduser,initialState)
  return (
    <div>
      <div>
        <form onSubmit={(el)=>{
           el.preventDefault()
           let obj={
            id:Date.now(),
            name:el.target.name.value,
            status:false
           }
           dispatch({key:'add',value:obj})
        }}>
          <input type="text" name='name' />
          <button type='submit'>Submit</button>
        </form>
      </div>
      {
        state.data.map((el) => {
          return <div>
            <h1>{el.name}</h1>
            <h2>{el.status?'Active':'Inactive'}</h2>
            <button onClick={()=>dispatch({key:'delete',value:el.id})}>delete</button>
            <input type="checkbox" checked={el.status} onChange={()=>dispatch({key:'edit',value:{...el,status:!el.status}})} />
          </div>
        })
      }
    </div>
  )
}

export default App
