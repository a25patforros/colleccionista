import axios from 'axios';
import { useRuntimeConfig } from '#imports';

export function createCommunicationManager(){
    const config = useRuntimeConfig();

    const api = axios.create({
        baseURL:'https://openlibrary.org',
        timeout:1000
    });

    //Get best books
    async function getBestBooks(){
        const response = await api.get('/subjects/bestsellers.json');
        return response.data.works
    }

    async function searchBooks(query) {
        const response= await api.get('/search.json', {
            params: {
                q: query,
                limit:20
            }
        });

        return response.data.docs ?? [];
    }
}