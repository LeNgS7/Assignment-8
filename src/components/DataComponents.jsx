import { useState } from "react"
function DataComponents(){
      const [data,setData] = useState([
    {id:1,name:"korn",gender:"male"},
    {id:2,name:"boss",gender:"male"}
  ])
  console.table(data)

  const [show,setShow] = useState(true)

    return(
        <div>
          <h1>จำนวนประชากร {data.length}</h1>
  <button onClick={()=>setShow(!show)}>{show? "ซ่อน":"แสดง"}</button>
    <ul>
      {show && data.map((item) => (
        <li key={item.id}>{item.id} {item.name} {item.gender}</li>
      ))}
    </ul>
    </div>
    )
}

export default DataComponents