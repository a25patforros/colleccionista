<template>
  <div class="favorites-page">
    <h1>Els meus favorits</h1>

    <p v-if="favoritesStore.favorites.length === 0">
      Encara no tens cap llibre als favorits.
    </p>

    <div v-else class="books-container">
      <ItemCard
        v-for="book in favoritesStore.favorites"
        :key="book.key"
        :book="book"
      >
        <template #actions>
          <button @click="favoritesStore.removeFavorite(book.key)">
            Quitar de favoritos
          </button>
        </template>
      </ItemCard>
    </div>
  </div>
</template>

<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

useHead({
  title: 'Els meus favorits | BookShelf'
})

const favoritesStore = useFavoritesStore()
</script>

<style scoped>
.favorites-page h1 {
  margin-bottom: 20px;
}

.books-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .books-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .books-container {
    grid-template-columns: 1fr;
  }
}
</style>