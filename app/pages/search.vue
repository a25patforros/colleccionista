
<template>
  <div class="search-page">
    <h1>Buscar libros</h1>

    <form @submit.prevent="buscarLibros" class="searchForm">
      <input
        v-model="query"
        type="text"
        placeholder="Escribe el título de un libro..."  
      >

      <button type="submit" :disabled="loading || !query.trim()">
        Buscar
      </button>
    </form>

    <p v-if="loading">Buscando libros...</p>

    <p v-else-if="error">
      {{ error }}
    </p>

    <p v-else-if="searched && books.length === 0">
      No se han encontrado libros.
    </p>

    <div v-else-if="books.length > 0" class="books-container">
      <ItemCard
        v-for="book in books"
        :key="book.key"
        :book="book"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { createCommunicationManager } from '~/services/communicationManager'

useHead({
  title: 'Buscar libros | BookShelf'
})

const config = useRuntimeConfig()
const api = createCommunicationManager(config)

const query = ref('')
const books = ref([])
const loading = ref(false)
const error = ref('')
const searched = ref(false)

async function buscarLibros() {
  const texto = query.value.trim()

  if (!texto) return

  loading.value = true
  error.value = ''
  searched.value = false
  books.value = []

  try {
    books.value = await api.searchBooks(texto)
    searched.value = true
  } catch (err) {
    console.error('Error al buscar libros:', err)
    error.value = 'Ha ocurrido un error al buscar los libros.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.books-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.search-page h1 {
  margin-bottom: 20px;
}

/* FORMULARIO */
.search-page form {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 450px;
  margin: 0 0 30px 0;
}

/* CAMPO DE BÚSQUEDA */
.search-page input {
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  border: 1px solid #8b6b44ec;
  border-radius: 6px;
  color: #645d58;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s ease;
}

.search-page input::placeholder {
  color: #bdb0a5;
}

.search-page input:focus {
  border-color: #634016ec;
}

/* BOTÓN */
.search-page button {
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  background-color: #634016ec;
  color: white;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.search-page button:hover:not(:disabled) {
  background-color: #634016ec;
}

.search-page button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
