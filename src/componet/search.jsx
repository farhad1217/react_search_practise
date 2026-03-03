import { useState } from "react"

const text = "abcdefghijklmnopqrstuvwxyz"

export default function Search(){
    const [search, setSerach] = useState("")
    let first = ""
    let searched = ""
    let last = ""
    if(search && text.includes(search)){
        let index = text.indexOf(search)
        let len = search.length
        first = text.slice(0, index)
        searched = text.slice(index, index + len)
        last = text.slice(index + len, text.length)
    }
    return <div>
        <input type="text" value={search} onChange={(event)=>setSerach(event.target.value)} placeholder="What you want to Search"/>
        <p>{first}<strong>{searched}</strong>{last}</p>
    </div>
}