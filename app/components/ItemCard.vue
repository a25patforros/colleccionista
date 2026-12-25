<template>
  <div class="card">
    <NuxtLink :to="`/item/${props.book.key.split('/').pop()}`" class="book-link">
      <div class="imageContainer">
        <div id="image" v-if="props.book.cover_i || props.book.cover_id">
          <img
            :src="`https://covers.openlibrary.org/b/id/${props.book.cover_i || props.book.cover_id}-M.jpg`"
            :alt="props.book.title"
          >
        </div>

        <div id="msgImage" v-else>
          <p>Portada no disponible</p>
        </div>
      </div>

      <div id="content">
        <h2 id="title">{{ props.book.title }}</h2>
        <p id="author">
          {{ book.author_name?.[0] || book.authors?.[0]?.name || 'Autor desconegut' }}
        </p>
      </div>
    </NuxtLink>

    <div class="actions">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  book: Object
})
</script>

<style scoped>
.card {
  width: 100%;
  background-color: #fffefa;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e9e5dc;
  padding: 15px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(57, 53, 46, 0.08);
}

.imageContainer {
  width: 100%;
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f3f0e8;
  border-radius: 8px;
  overflow: hidden;
}

#image {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

#image img {
    width: auto;
    height: 80%;
    object-fit: fill;
}

#msgImage {
  text-align: center;
  color: #89847a;
  font-family: Arial, sans-serif;
  font-size: 13px;
}

#content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  padding: 17px 5px 5px;
}

#content h2 {
  width: 100%;
  font-size: 15px;
  line-height: 1.4;
  font-weight: normal;
  color: #39352e;
  margin: 0 0 8px;
}

#content p {
  font-family: Arial, sans-serif;
  font-size: 12px;
  color: #89847a;
  margin: 0 0 5px;
}

/*Boton favorits */
.actions {
  display: flex;
  justify-content: center;
  margin-top: 12px;
}

.actions :deep(button) {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #8b6b44;
  border-radius: 7px;
  background-color: #f3f0e8;
  color: #634016;
  font-family: Arial, sans-serif;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.actions :deep(button:hover) {
  background-color: #634016;
  color: #fffefa;
  border-color: #634016;
}

.book-link {
  text-decoration: none;
  color: inherit;
  display: block;
}
</style>