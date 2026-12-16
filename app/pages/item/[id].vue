<template>
  <div class="item-page">
    <p v-if="pending">Cargando libro...</p>

    <p v-else-if="error">
      Ha ocurrido un error al cargar el libro.
    </p>

    <div v-else-if="item">
      <h1>{{ item.title }}</h1>
      <pre>{{ item }}</pre>
    </div>

    <p v-else>
      No se ha encontrado el libro.
    </p>
  </div>
</template>

<script setup>
const route = useRoute()

const {
  item,
  pending,
  error
} = useItem(route.params.id)
</script>