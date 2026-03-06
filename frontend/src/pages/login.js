import {useState} from "react"

export default function Login(){

const [u,setU]=useState("")
const [p,setP]=useState("")

async function login(){

const res = await fetch("http://127.0.0.1:8000/login",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({username:u,password:p})
})

const data = await res.json()

if(data.role==="admin"){
window.location="/admin"
}else{
window.location="/chat"
}

}

return(

<div className="flex items-center justify-center h-screen bg-slate-950">

<div className="bg-slate-900 p-10 rounded-xl shadow-lg w-96">

<h1 className="text-3xl font-bold text-center mb-6">
AI FAQ Assistant
</h1>

<input
className="w-full mb-4 p-3 rounded bg-slate-800 border border-slate-700"
placeholder="Username"
onChange={(e)=>setU(e.target.value)}
/>

<input
className="w-full mb-4 p-3 rounded bg-slate-800 border border-slate-700"
type="password"
placeholder="Password"
onChange={(e)=>setP(e.target.value)}
/>

<button
onClick={login}
className="w-full bg-blue-600 hover:bg-blue-500 p-3 rounded font-semibold"
>
Login
</button>

</div>

</div>

)

}