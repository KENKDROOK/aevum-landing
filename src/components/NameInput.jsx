import { useState } from "react"

export default function NameInput() {
                const [name, setName] = useState("")
    return (


        <div>
            <input type ="text" placeholder="Enter Name" onChange ={(e) => setName(e.target.value)} />
           <p>Welcome {name}</p>
           </div >
    );



}

