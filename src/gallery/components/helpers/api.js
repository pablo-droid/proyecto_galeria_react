const {VITE_ACCES_KEY} = import.meta.env;

const URL_BASE = "https://api.unsplash.com/";

export const getUnsplashData = async (query) => {
    try {
        const response = await fetch(URL_BASE + query, {
            headers: {
                Authorization: `Client-ID ${VITE_ACCES_KEY}`
            }
        });

        if (!response.ok) {
            throw `LLamada invalida: ${query}`;
        }

        const data = await response.json();
        console.log(data)

        return data.results;
    } catch (error) {
        throw error; 
    }
}