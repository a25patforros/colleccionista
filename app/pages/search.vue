
<template>
  <div class="search-page">
    <h1>Buscar libros</h1>

    <form @submit.prevent="buscarLibros">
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


