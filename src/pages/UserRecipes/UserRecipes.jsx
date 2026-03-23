import { useEffect, useState } from "react";
import { useParams } from "react-router";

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
            .then(data => setFilter(data.recipes));
    }, [])
    return (
        <div>
            <div className="titre ">
                Les recettes de {user.firstName} {user.lastName}
            </div>

            {filter.map(recette => (
                <div>
                    Recette : {recette.name}
                </div>
            ))}
        </div>

    )

}