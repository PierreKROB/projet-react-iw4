import { useEffect, useState } from "react"
import { useMemo } from "react"
import { lazy } from "react"

export default function Autocomplete(url, template) {
    console.log("url de la recherche : ", url)

    const [search, setSearch] = useState("")
    const [result, setResult] = useState([])
    console.log("recherche: ", search)
    const fetchResults = (search) => {
        fetch(`${url}${search}`)
            .then(result => result.json())
            .then(data => setResult(data.recipes))
    }

    const OptionComponent = useMemo(
        () => lazy(template),
        [template]
    )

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
                <div>
                    <div className="border border-indigo-300 rounded-2xl shadow-md"></div>
                    {result.map(option => {
                        return (
                            <div className="option p-4 hover:bg-blue-500 cursor-pointer hover:text-white" key={"option-" + option.key} data-key={option.key} onClickCapture={() => handleSelect(option)}>
                                <Suspense fallback={<div>Chargement</div>}>
                                    <OptionComponent item={option} />
                                </Suspense>
                            </div>
                        )
                    })}
                </div>
            }
        </div>




        // <div className="border border-indigo-300 rounded-2xl shadow-md">

        //     {result.map(recipe => (
        //         <Link to={`/recipes/${recipe.id}`}>
        //             <div key={recipe.id} className="result-bar border-b border-indigo-50 p-2 hover:bg-indigo-200 hover:rounded-2xl">
        //                 <div>{recipe.name} </div>
        //                 <div>
        //                     <div>Rate: {recipe.rating} Difficulty: {recipe.difficulty} <img
        //                         src={recipe.image}
        //                         alt={recipe.name}
        //                         className="max-h-20 object-contain"
        //                     /></div>
        //                 </div>

        //             </div>
        //         </Link>
        //     ))}
        // </div>


    )
}