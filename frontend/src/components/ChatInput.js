import { useState } from "react"

export default function ChatInput({onSend}){

const [text,setText]=useState("")

function send(){

if(!text) return

onSend(text)

setText("")

}

return(

<div className="border-t border-slate-800 p-4 flex">

<input
value={text}
onChange={(e)=>setText(e.target.value)}
placeholder="Ask anything..."
className="flex-1 p-3 rounded bg-slate-800 border border-slate-700"
/>

<button
onClick={send}
className="ml-3 px-6 bg-blue-600 rounded hover:bg-blue-500"
>
Send
</button>

</div>

)

}