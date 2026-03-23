import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import RecipesComponent from "../../components/RecipesComponent/RecipesComponent";
import Autocomplete from "../../components/Autocomplete/Autocomplete";

export default function Recipes() {
    // https://dummyjson.com/recipes
    const [recipeList, setRecipeList] = useState([]);
    const [skip, setSkip] = useState(0);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const recetteNav = (recipe) => {
        navigate(`/recipes/${recipe.id}`);
    }

    const userNav = (user) => {
        navigate(`/users/${user.id}`);
    }

    const onScroll = (e) => {
        if (loading) {
            return;
        }
        console.log("scrollTop :" + e.target.scrollTop)
        console.log("scrollAvailable :" + (e.target.scrollHeight - e.target.clientHeight))
        if (e.target.scrollTop + 1 >= e.target.scrollHeight - e.target.clientHeight) {
            setSkip(skip + 10)
        }
    }

    useEffect(() => {
        setLoading(true);
        fetch(`https://dummyjson.com/recipes/?limit=20&skip=${skip}`)
            .then(result => result.json())
            .then(data => {
                setLoading(false);
                setRecipeList([...recipeList, ...data.recipes])
            })
    }, [skip]);

    return (
        <div>
            <div>
                <Autocomplete url="https://dummyjson.com/recipes/?q=" template={() => import("../../components/Autocomplete/Option/Recipe.jsx")} source="recipes" onSelect={recetteNav} />

                <Autocomplete url="https://dummyjson.com/users?q=" template={() => import("../../components/Autocomplete/Option/User.jsx")} source="users" onSelect={userNav}/>
            </div>
            <div className="product-list flex flex-wrap p-4 bg-neutral-100 gap-2 h-[calc(100vh-40px)] overflow-y-auto" onScroll={onScroll}>
                {console.log(recipeList)}



                {recipeList.map(recipe => <RecipesComponent recipe={recipe} key={recipe.id} />)}
                {/* {productList.map(product => <ProductCard product={product} key={product.id}/>)} */}
                {loading &&
                    <>
                        <div className="loading w-[calc(20%-0.5rem)] h-50 bg-neutral-200"></div>
                        <div className="loading w-[calc(20%-0.5rem)] h-50 bg-neutral-200"></div>
                        <div className="loading w-[calc(20%-0.5rem)] h-50 bg-neutral-200"></div>
                        <div className="loading w-[calc(20%-0.5rem)] h-50 bg-neutral-200"></div>
                        <div className="loading w-[calc(20%-0.5rem)] h-50 bg-neutral-200"></div>
                    </>
                }
            </div>
        </div>
    )
}