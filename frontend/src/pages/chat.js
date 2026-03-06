import {useState} from "react"
import Sidebar from "../components/Sidebar"
import ChatMessage from "../components/ChatMessage"
import ChatInput from "../components/ChatInput"

export default function Chat(){

const [messages,setMessages]=useState([])

async function ask(question){

const userMsg={
role:"user",
content:question,
time:new Date().toLocaleTimeString()
}

setMessages(m=>[...m,userMsg])

const res = await fetch("http://127.0.0.1:8000/chat",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({question})
})

const data = await res.json()

const botMsg={
role:"bot",
content:data.answer,
time:new Date().toLocaleTimeString()
}

setMessages(m=>[...m,botMsg])

}

return(

<div className="flex h-screen">

<Sidebar/>

<div className="flex flex-col flex-1">

<div className="flex-1 overflow-y-auto p-6 scrollbar">

{messages.map((msg,i)=>(
<ChatMessage key={i} msg={msg}/>
))}

</div>

<ChatInput onSend={ask}/>

</div>

</div>

)

}