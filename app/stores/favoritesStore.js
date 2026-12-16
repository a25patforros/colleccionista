import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])

  function isFavorite(id) {
    return favorites.value.some(book => book.key === id)
  }

  function addFavorite(book) {
    if (!isFavorite(book.key)) {
      favorites.value.push(book)
    }
  }

  function removeFavorite(id) {
    favorites.value = favorites.value.filter(book => book.key !== id)
  }

  return {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite
  }
});