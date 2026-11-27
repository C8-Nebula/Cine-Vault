const API_URL = 'http://localhost:3000'

async function getAllMovies() {
    try {
        const res = await fetch(`${API_URL}/peliculas`);
        const data = await res.json();
        return data
    } catch (error) {
        console.error('Error en GET:', error);
        return []
    }
}
