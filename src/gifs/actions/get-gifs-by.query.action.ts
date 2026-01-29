import type { GiphyGif, GiphyResponse } from "../interfaces/giphy.response";
import { giphyApi } from "../api/giphy.api";

export const getGifsByQuery = async (query: string): Promise<GiphyGif[]> => {
    try {
        const response = await giphyApi<GiphyResponse>(
            '/search',
            {
                params: {
                    q: query,
                    limit: 10,
                }
            }
        );

        return response.data.data.map((gif) => ({
            id: gif.id,
            title: gif.title,
            url: gif.images.original.url,
            width: Number(gif.images.original.width),
            height: Number(gif.images.original.height),
        }));
    } catch (error: any) {
        console.error('Error al buscar GIFs:', error);
        
        if (error.response) {
            // El servidor respondió con un código de error
            if (error.response.status === 401) {
                console.error('❌ Error 401: API Key inválida o no autorizada');
                console.error('Verifica que tu API key sea correcta en el archivo .env');
            } else {
                console.error('❌ Error de respuesta:', error.response.status, error.response.data);
            }
        } else if (error.request) {
            // La petición se hizo pero no hubo respuesta
            console.error('❌ Error de red: No se recibió respuesta del servidor');
        } else {
            // Algo más causó el error
            console.error('❌ Error:', error.message);
        }
        
        throw error;
    }
};