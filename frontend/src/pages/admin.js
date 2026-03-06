export default function Admin(){

async function upload(e){

const file = e.target.files[0]

const form = new FormData()

form.append("file",file)

await fetch("http://127.0.0.1:8000/upload",{
method:"POST",
body:form
})

alert("FAQ uploaded successfully")

}

return(

<div className="flex h-screen bg-slate-950 text-white">

<div className="w-64 bg-slate-900 p-6 border-r border-slate-800">

<h2 className="text-xl font-bold mb-4">
Admin Dashboard
</h2>

<p className="text-sm text-slate-400">
Upload FAQ datasets
</p>

</div>

<div className="flex-1 p-10">

<h1 className="text-3xl font-bold mb-6">
Upload FAQ File
</h1>

<input
type="file"
onChange={upload}
className="p-3 bg-slate-800 rounded border border-slate-700"
/>

</div>

</div>

)

}