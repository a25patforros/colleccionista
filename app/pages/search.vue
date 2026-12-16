<template>
  <div class="search-page">
    <h1>Buscar libros</h1>

    <SearchBar
      v-model="query"
      :loading="loading"
      @search="buscarLibros"
    />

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
      >
        <template #actions>
          <button @click="toggleFavorite(book)">
            {{ favoritesStore.isFavorite(book.key) ? 'Quitar de favoritos' : 'Añadir a favoritos' }}
          </button>
        </template>
      </ItemCard>
    </div>
  </div>
</template>

<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'Buscar libros | BookShelf'
})

const {
  query,
  books,
  loading,
  error,
  searched,
  buscarLibros
} = useSearch();

const favoritesStore = useFavoritesStore()

function toggleFavorite(book) {
  if (favoritesStore.isFavorite(book.key)) {
    favoritesStore.removeFavorite(book.key)
  } else {
    favoritesStore.addFavorite(book)
  }
}
</script>

<style scoped>
.search-page h1 {
  margin-bottom: 20px;
}

.books-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

</style>