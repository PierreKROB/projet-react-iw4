import { Link } from 'react-router';

export default function RecipesComponent({ recipe }) {
    // console.log(recipe)
    return (
        <Link to={`/recipes/${recipe.id}`} className="product w-[calc(20%-0.5rem)] bg-white p-4 rounded-md shadow-md flex flex-col h-70 gap-1">
            <div className="picture h-40 flex justify-center">
                <img src={recipe.image} className='h-full' />
            </div>
            <div className="title text-center h-15">{recipe.name}</div>
            <div className="prep text-right ">{recipe.prepTimeMinutes} min</div>
            <div className="flex justify-between">
                <div className="rate">{recipe.rating}/5</div>
                <div className="difficulty ">{recipe.difficulty}</div>
            </div>
        </Link>
    )
}