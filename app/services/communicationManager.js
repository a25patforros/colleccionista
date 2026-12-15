import axios from 'axios';

export function createCommunicationManager(config){
    const api = axios.create({
        baseURL: config.public.apiBase,
        timeout:10000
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

    async function getItemsByCategory(category){
        const response = await api.get(`/subjects/${category}.json`, {
            params: {
                limit:20
            }
        });

        return response.data.works ?? [];
    }

    async function getItemById(id){
        const response = await api.get(`/works/${id}.json`)

        return response.data;
    }

    return{
        getBestBooks,
        searchBooks,
        getItemsByCategory,
        getItemById
    }
}