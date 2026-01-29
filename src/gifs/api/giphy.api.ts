import axios from "axios";

const apiKey = import.meta.env.VITE_GIPHY_API_KEY;

if (!apiKey) {
    console.error('⚠️ VITE_GIPHY_API_KEY no está definida. Por favor, crea un archivo .env con tu API key de Giphy.');
    console.error('⚠️ El archivo .env debe estar en la raíz del proyecto y contener: VITE_GIPHY_API_KEY=tu_api_key');
} else {
    console.log('✅ API Key cargada:', apiKey.substring(0, 10) + '...');
}

export const giphyApi = axios.create({
    baseURL: 'https://api.giphy.com/v1/gifs',
    params: {
        lang: 'es',
        api_key: apiKey,
    },
})