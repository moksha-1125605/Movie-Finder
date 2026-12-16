
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Favorites from "./pages/Favorites"
import Navbar from "./components/Navbar"
import { MovieProvider } from "./contexts/MovieContext"

function App() {
    return (
        <MovieProvider>
            <div className="min-h-screen bg-zinc-950">
                <Navbar />

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/favorites" element={<Favorites />} />
                    </Routes>
                </main>
           </div>
        </MovieProvider>
    )
}

export default App
