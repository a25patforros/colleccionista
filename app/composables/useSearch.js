import { ref } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'

export function useSearch() {
    const config = useRuntimeConfig();
    const api = createCommunicationManager(config);

    const query = ref('');
    const books = ref([]);
    const loading = ref(false);
    const error = ref('');
    const searched = ref(false);

    async function buscarLibros() {
    const texto = query.value.trim();

    if (!texto) return;

    loading.value = true;
    error.value = '';
    searched.value = false;
    books.value = [];

    try {
    books.value = await api.searchBooks(texto);
    searched.value = true;
    } catch (err) {
    console.error('Error al buscar libros:', err);
    error.value = 'Ha ocurrido un error al buscar los libros.';
    } finally {
    loading.value = false;
    }

    }

    return {
        query,
        books,
        loading,
        error,
        searched,
        buscarLibros
    }
}