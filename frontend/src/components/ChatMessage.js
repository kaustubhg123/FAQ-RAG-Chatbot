import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export default function ChatMessage({msg}){

return(

<div className={`mb-6 ${msg.role==="user"?"text-right":""}`}>

<div
className={`
inline-block px-4 py-3 rounded-lg max-w-xl
${msg.role==="user"
? "bg-blue-600"
: "bg-slate-800"}
`}
>

<ReactMarkdown remarkPlugins={[remarkGfm]}>
{msg.content}
</ReactMarkdown>

</div>

<div className="text-xs text-slate-400 mt-1">
{msg.time}
</div>

</div>

)

}