<template>
  <div>
    <section class="pageHeader">
      <p class="eyebrow">LA TEVA PROPERA LECTURA</p>
      <h1>Descobreix llibres<span>.</span></h1>
      <p class="subtitle">
        Troba històries que t'acompanyin.
      </p>
    </section>

    <div class="booksContainer">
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
    title: 'Inici | BookShelf',
    meta: [
        {
            name: 'description',
            content: 'Descobreix llibres i troba la teva propera lectura.'
        }
    ]
});

import { createCommunicationManager } from '~/services/communicationManager';

const config = useRuntimeConfig();
const api = createCommunicationManager(config);
const books = ref([]);
const favoritesStore = useFavoritesStore();

function toggleFavorite(book) {
  if (favoritesStore.isFavorite(book.key)) {
    favoritesStore.removeFavorite(book.key)
  } else {
    favoritesStore.addFavorite(book);
  }
}

onMounted(async () => {
  books.value = await api.getBestBooks();
});
</script>

<style scoped>
.pageHeader {
  margin-bottom: 40px;
}

.eyebrow {
  color: #78866b;
  font-family: Arial, sans-serif;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.pageHeader h1 {
  font-size: clamp(30px, 4vw, 42px);
  font-weight: normal;
  letter-spacing: -1.5px;
  margin: 0;
}

.pageHeader h1 span {
  color: #78866b;
}

.subtitle {
  color: #89847a;
  font-size: 15px;
  margin-top: 10px;
}

.booksContainer {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 28px;
}

@media (max-width: 500px) {
  .booksContainer {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }
}
</style>