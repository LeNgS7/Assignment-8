import { useState } from "react"
function AgeComponents(){
    const name = "Hello"
  const [age,setAge] = useState(20)

    function add(){
    setAge(age+1)
  }
  function Subtract(){
    setAge(age-1)
  }
    return(
    <div>
  <h1> ไม่บอกกกกกกกกกกก = {name}</h1>
  <p>Suiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii</p>

    <h2>อายุ = {age}</h2>

  <button onClick={add}>เพิ่ม</button>
  <button onClick={Subtract}>ลด</button>
  </div>
    )
}

export default AgeComponents