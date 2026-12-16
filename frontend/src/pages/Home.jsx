
import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react"
import { getPopularMovies, searchMovies } from "../services/api"

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async ()=> {
            try {
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            }catch(err) {
                console.log(err)
                setError("Failed to load")
            }
            finally{
                setLoading(false)
            }
        }
        loadPopularMovies()
    }, [])

    const handleSearch = async (e) => {
        e.preventDefault()
        if (!searchQuery.trim() || loading) return

       setLoading(true)
        try {
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        } catch (err) {
            console.log(err)
            setError("Failed to search movies...")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white">
            <div className="mx-auto max-w-7xl px-6 py-8">

                <h1 className="mb-6 text-3xl font-bold">
                    Discover Movies
                </h1>

                <div className="mb-8">
                    <form
                        onSubmit={handleSearch}
                        className="flex gap-3"
                    >
                        <input
                            type="text"
                            placeholder="Search for movies..."
                            className="flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-red-600 px-6 py-3 font-semibold transition-all duration-300 hover:bg-red-700 active:scale-95"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {error && <div className="error-message">{error}</div>}
            {loading ? (
                <div className="loading">Loading..</div>
            ): (
                <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                    {movies
                        .filter((movie) =>
                            movie.title.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map((movie) => (
                            <MovieCard movie={movie} key={movie.id} />
                        ))}
                </div>
            )} 
            </div>
        </div>
    )
}

export default Home
