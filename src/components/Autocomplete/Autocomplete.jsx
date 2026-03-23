import { useEffect, useState } from "react"
import { Link } from "react-router"

export default function Autocomplete( data, template) {
    const [search, setSearch] = useState("")
    const [result, setResult] = useState([])

    const fetchResults = (search) => {
        fetch(`https://dummyjson.com/recipes/search?q=${search}`)
            .then(result => result.json())
            .then(data => setResult(data.recipes))
    }

    useEffect(() => {
        if (search) {
            fetchResults(search)
            console.log(result)
        }
    }, [search])

    return (
        <div className="p-4">
            <input type="text" className="search-bar w-full border-2 border-gray-500 rounded-2xl px-2 p-1 " placeholder="Recherche" value={search} onChange={(e) => setSearch(e.target.value)} />
            {search.length > 0 &&
                <div className="border border-indigo-300 rounded-2xl shadow-md">

                    {result.map(recipe => (
                        <Link to={`/recipes/${recipe.id}`}>
                            <div key={recipe.id} className="result-bar border-b border-indigo-50 p-2 hover:bg-indigo-200 hover:rounded-2xl">
                                <div>{recipe.name} </div>
                                <div>
                                    <div>Rate: {recipe.rating} Difficulty: {recipe.difficulty} <img
                                        src={recipe.image}
                                        alt={recipe.name}
                                        className="max-h-20 object-contain"
                                    /></div>
                                </div>

                            </div>
                        </Link>
                    ))}
                </div>
            }
        </div>

    )
}