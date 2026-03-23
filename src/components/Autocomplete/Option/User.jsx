import { Link } from "react-router";

export default function User({ item }) {
    return (
        <Link to={`/users/${item.id}`}>
            <div key={item.id} className="result-bar border-b border-indigo-50 p-2 hover:bg-indigo-200 hover:rounded-2xl">
                <div>{item.firstName} {item.lastName} </div>
                <div>
                    <div>Age: {item.age} Genre: {item.gender} <img
                        src={item.image}
                        alt={item.firstName}
                        className="max-h-20 object-contain"
                    /></div>
                </div>

            </div>
        </Link>
    )
}