import { useState } from "react"
import axios from "axios"

export default function Delete() {
    
    const [isbn, setIsbn] = useState()

    const [serverMsg, setServerMsg] = useState()

    const handleDelBook = async (e) => {
        try{
            e.preventDefault()
            const myResult = await axios.delete("https://mern-server-up9t.onrender.com/del/" + isbn)
            setServerMsg(myResult.data)
        }catch(err){
            console.log(err)
        }
    }
    return (
        <>
            <div className="container d-flex justify-content-center">
                <div className="col-4">
                    <h3 className="text-center text-primary">REMOVE BOOK</h3>
                    <form className="form-control bg-info-subtle">
                        <div className="p-2">
                            <label>ISBN</label>
                            <input type="number" className="form-control" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
                        </div>
                        
                        <div className="p-2">
                            <button className="btn btn-primary" onClick={(e) => handleDelBook(e)}>Delete Book</button>
                        </div>
                        <div className="p-3">
                            <p className="text-center text-success">{serverMsg}</p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
