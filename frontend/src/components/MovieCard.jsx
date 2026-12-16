import { useMovieContext } from "../contexts/MovieContext"

function MovieCard({ movie }) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite = isFavorite(movie.id)
    function onFavoriteClick(e) {
        e.preventDefault()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    return (
        <div className="group overflow-hidden rounded-xl bg-zinc-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

            <div className="relative aspect-[2/3] overflow-hidden">
                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-start justify-end p-3 opacity-100 transition-opacity">
                    <button
                        className={`rounded-full p-2 text-xl transition-all duration-300 hover:scale-125 hover:bg-red-600 ${ favorite ? "bg-red-600" : "bg-black/60"}`}
                        onClick={onFavoriteClick}
                    >
                        {favorite ? "❤️" : "🤍"}
                    </button>
                </div>
            </div>

            <div className="space-y-2 p-4">
                <h3 className="truncate text-lg font-semibold text-white">
                    {movie.title}
                </h3>

                <p className="text-sm text-gray-400">
                    {movie.release_date?.split("-")[0]}
                </p>
            </div>

        </div>
    )
}

export default MovieCard
