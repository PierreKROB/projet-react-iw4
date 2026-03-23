import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function RecipesDetails() {
    const [recipe, setRecipe] = useState({ ingredients: [], instructions: [], tags: [], prepTimeMinutes: 0, cookTimeMinutes: 0, caloriesPerServing: 0, userId: 0, rating: 0, reviewCount: 0, servings: 0 });
    const { id } = useParams();
    useEffect(() => {
        fetch(`https://dummyjson.com/recipes/${id}`)
            .then(result => result.json())
            .then(data => setRecipe(data));
    }, [])

    return (
        <main className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Image */}
                <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-center">
                    <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="max-h-96 object-contain"
                    />
                </div>

                {/* Infos principales */}
                <div className="flex flex-col gap-4">
                    <div>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">{recipe.brand}</p>
                        <h1 className="text-3xl font-bold text-gray-900 mt-1">{recipe.name}</h1>
                    </div>

                    <div className="flex items-baseline gap-3">
                        <span className="text-lg text-green-500 ">
                            {recipe.prepTimeMinutes} min de préparation
                        </span>
                        <span className="bg-red-100 text-orange-500 text-sm font-medium px-2 py-1 rounded">
                            {recipe.cookTimeMinutes} min de cuisson
                        </span>
                    </div>

                    <div className="flex items-baseline gap-3">
                        <span className="text-blue-500">
                            {recipe.servings} servings
                        </span>
                        <span className="text-yellow-500 ">
                            {recipe.caloriesPerServing} calories per serving
                        </span>
                    </div>



                    <div className="flex flex-wrap gap-2">
                        {recipe.tags.map((tag) => (
                            <span
                                key={tag}
                                className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {recipe.ingredients.map((ingredient) =>
                        <div className="ingredient ">
                            {ingredient}
                        </div>
                    )}

                    {/* <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${recipe.availabilityStatus === "In Stock" ? "bg-green-500" : "bg-red-500"}`}></span>
                        <span className="text-sm font-medium text-gray-700">{recipe.availabilityStatus}</span>
                        <span className="text-sm text-gray-500">({recipe.stock} en stock)</span>
                    </div> */}

                </div>
            </div>

            <div className="instructions ">
                {recipe.instructions.map((instruction) =>
                    <div className="instruction ">
                        Step {} : {instruction}
                    </div>
                )}

            </div>
        </main>
    )
}
