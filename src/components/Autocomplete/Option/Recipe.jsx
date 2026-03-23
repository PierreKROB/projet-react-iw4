export default function Recipe({ item }) {
    return (
            <div key={item.id} className="result-bar border-b border-indigo-50 p-2 hover:bg-indigo-200 hover:rounded-2xl">
                <div>{item.name} </div>
                <div>
                    <div>Rate: {item.rating} Difficulty: {item.difficulty} <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-20 object-contain"
                    /></div>
                </div>

            </div>
    )
}