import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

export default function UserRecipes() {
    const [user, setUser] = useState({ age: 0 });
    const [filter, setFilter] = useState([])
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://dummyjson.com/users/${id}`)
            .then(result => result.json())
            .then(data => setUser(data));
    }, [])

    useEffect(() => {
        fetch(`https://dummyjson.com/recipes/`)
            .then(result => result.json())
            .then(data => {
                const userRecipes = data.recipes.filter(recipe => recipe.userId == id)
                setFilter(userRecipes)
            })
    }, [])



    return (
        <div>
            <div className="titre ">
                Les recettes de {user.firstName} {user.lastName}
            </div>

            {filter.map((recette =>
                <Link to={`/recipes/${recette.id}`}>
                    Recette : {recette.name}, {recette.userId}
                </Link>
            ))}
        </div>

    )

}