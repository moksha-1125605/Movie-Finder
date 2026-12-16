import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites() {
    const {favorites} = useMovieContext()

    return (
        <div className="min-h-screen bg-zinc-950 text-white">
            <div className="mx-auto max-w-7xl px-6 py-8">

                <h1 className="mb-8 text-3xl font-bold">
                    Your Favorites
                </h1>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                        {favorites.map((movie) => (
                            <MovieCard
                                movie={movie}
                                key={movie.id}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="mx-auto max-w-2xl py-16 text-center">
                        <h2 className="mb-3 text-2xl font-semibold">
                            No Favorites Yet
                        </h2>

                        <p className="text-gray-400">
                            Start adding movies to your favorites
                            and they will appear here.
                        </p>
                    </div>
                )}

            </div>
        </div>
    )
}

export default Favorites
