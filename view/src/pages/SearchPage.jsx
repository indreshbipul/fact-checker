import { useEffect, useState } from "react";
import { historyService,searchService } from "../services/apiServices";
import generateToken from "../utils/tokenGen";
import Loader from "../components/Loader";

function SearchPage() {
    const [claim, setClaim] = useState("");
    const [result, setResult] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false)
    const [refresh,setRefresh] = useState({})
    
    useEffect(() => {
        const token = localStorage.getItem('token')
        if(!token){
            setHistory([])
            setLoading(false)
        }
        if(token){
            historyService(token)
            .then(({res,status}) =>{
                if(status != 200){
                    return
                }
                setHistory(res.data)
            })
            .catch(err =>{
                setLoading(false)
                return
            })
        }
    }, [refresh]);

    const search_btn = ()=>{
        setLoading(true)
        let token = localStorage.getItem('token')
        if(!token){
            token = generateToken()
            localStorage.setItem('token',token)
        }
        setRefresh(prev => ({...prev}))
        searchService({question : claim, userToken : token})
        .then(({res,status})=>{
            if(status !== 200){
                setLoading(false)
                return
            }
            setResult(res.data)
            setLoading(false)
        })
        .catch(err=>{
            setLoading(false)
        })
    }
    let verdict, reasoning
    if(result){
        [verdict, reasoning] = result.split(",");
    }

    const clear_btn = ()=>{
        localStorage.removeItem('token')
        setHistory([])
    }

    if(loading){
        return <Loader />
    }
    
    return (
        <div className="min-h-screen bg-gray-300 pt-5">
            <div className="max-w-4xl mx-auto px-4">
                {/* Search Box */}
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-2xl font-semibold mb-4">
                        Fact Check Any Claim
                    </h2>
                    <div className="flex gap-3">
                        <input type="text" placeholder="Enter your claim..." value={claim}
                        onChange={(e) =>
                            setClaim(e.target.value)
                        }
                        className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        />
                        <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
                            onClick={()=>{search_btn()}}
                        >  
                            Verify
                        </button>
                    </div>
                </div>

                {/* Result */}
                {result && (
                <div className="bg-white mt-6 p-6 rounded-2xl shadow-md">
                    <h3 className="text-xl font-bold mb-2">
                        Verification Result
                    </h3>
                    <p className={`font-bold text-lg ${ verdict === "Real" ? "text-green-600" : "text-red-600"}`}>
                        {verdict}
                    </p>
                    <p className="mt-3 text-gray-700">
                        {reasoning}
                    </p>
                </div>
                )}

                {/* History */}
                <div className="bg-white mt-6 p-6 rounded-2xl shadow-md">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">
                            Past Search History
                        </h3>
                        <button onClick={()=>{clear_btn()}} className="text-red-500 hover:text-red-700">
                            Clear
                        </button>
                    </div>
                    <div className="space-y-4">
                        {history.length === 0 ? (
                        <p className="text-gray-500">
                            No history found.
                        </p>
                        ) : (
                        history.map((item, index) => (
                            <div key={index} className="border border-gray-200 rounded-xl p-4">
                                <p className="font-semibold">
                                    <strong className="text-black">Asked -</strong> {item.claim?.toUpperCase()}
                                </p>
                                <p className={`font-bold mt-1 ${item.verdict === "Real" ? "text-green-600" : "text-red-600"}`}>
                                    {item.verdict}
                                </p>
                                <p className="text-gray-600 mt-2">
                                    {item.reasoning}
                                </p>

                            </div>
                        ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchPage