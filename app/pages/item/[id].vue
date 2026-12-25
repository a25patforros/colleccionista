
<template>
  <div class="item-page">

    <p v-if="pending" class="message">
      Cargando libro...
    </p>

    <p v-else-if="error" class="message error">
      Ha ocurrido un error al cargar el libro.
    </p>

    <!-- Info -->
    <div v-else-if="item && !item.notFound" class="book-detail">

      <!-- portada -->
      <div class="book-cover">
        <img
          v-if="item.covers?.length && item.covers[0] !== -1"
          :src="`https://covers.openlibrary.org/b/id/${item.covers[0]}-L.jpg`"
          :alt="`Portada de ${item.title}`"
        >

        <p v-else class="no-cover">
          Portada no disponible
        </p>
      </div>

      <!-- información -->
      <div class="book-info">

        <p class="eyebrow">DETALLE DEL LIBRO</p>

        <h1>{{ item.title }}</h1>

        <div class="separator"></div>

        <!-- descripción -->
        <section class="info-section">
          <h2>Sinopsis</h2>

          <p class="description">
            {{
              typeof item.description === 'string'
                ? item.description
                : item.description?.value || 'No hay descripción disponible.'
            }}
          </p>
        </section>

        <!-- temáticas -->
        <section v-if="item.subjects?.length" class="info-section">
          <h2>Temáticas</h2>

          <div class="subjects">
            <span
              v-for="subject in item.subjects.slice(0, 10)"
              :key="subject"
              class="subject"
            >
              {{ subject }}
            </span>
          </div>
        </section>

        <!-- lugares -->
        <section v-if="item.subject_places?.length" class="info-section">
          <h2>Lugares</h2>

          <p class="extra-info">
            {{ item.subject_places.join(', ') }}
          </p>
        </section>

        <!-- epoca -->
        <section v-if="item.subject_times?.length" class="info-section">
          <h2>Época</h2>

          <p class="extra-info">
            {{ item.subject_times.join(', ') }}
          </p>
        </section>

        <!-- generos -->
        <section v-if="item.genres?.length" class="info-section">
          <h2>Géneros</h2>

          <div class="subjects">
            <span
              v-for="genre in item.genres"
              :key="genre"
              class="subject"
            >
              {{ genre.split('/').pop() }}
            </span>
          </div>
        </section>

      </div>
    </div>

    <p v-else class="message">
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

// Título dinámico de la pestaña
useHead({
  title: () => item.value && !item.value.notFound //si encuentra el libro y la info devuelve el titulo del libro, si no devuelve otro generico
    ? `${item.value.title} | BookShelf`
    : 'Detalle del libro | BookShelf'
})
</script>

<style scoped>
.item-page {
  max-width: 1150px;
  margin: 0 auto;
}

/* Contenedor principal */
.book-detail {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 50px;
  background-color: #fffefa;
  padding: 40px;
  border: 1px solid #e9e5dc;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(57, 53, 46, 0.04);
}

/* Portada */

.book-cover img {
  width: 100%;
  max-height: 480px;
  object-fit: contain;
  border-radius: 5px;
  box-shadow: 0 8px 20px rgba(57, 53, 46, 0.15);
}

.no-cover {
  align-self: center;
  color: #89847a;
  font-family: Arial, sans-serif;
  font-size: 13px;
}

/* Información */
.book-info {
  padding: 5px 0;
}

.eyebrow {
  color: #8b6b44;
  font-size: 11px;
  letter-spacing: 2px;
  margin: 0 0 15px;
}

.book-info h1 {
  font-size: 32px;
  font-weight: normal;
  line-height: 1.3;
  color: #39352e;
  margin: 0;
}

.separator {
  width: 55px;
  height: 2px;
  background-color: #9aa58d;
  margin: 22px 0;
}

/* Secciones */
.info-section {
  margin-bottom: 27px;
}

.info-section h2 {
  color: #78866b;
  font-size: 17px;
  font-weight: normal;
  margin: 0 0 12px;
}

.description {
  color: #645d58;
  font-family: Arial, sans-serif;
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-line;
}

.extra-info {
  color: #645d58;
  font-family: Arial, sans-serif;
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

/* Etiquetas */
.subjects {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.subject {
  background-color: #e9ede5;
  color: #78866b;
  padding: 7px 12px;
  border-radius: 20px;
  font-family: Arial, sans-serif;
  font-size: 12px;
}

/* Mensajes */
.message {
  color: #645d58;
  text-align: center;
  padding: 40px 10px;
  font-family: Arial, sans-serif;
}

.error {
  color: #a45b50;
}

/* Volver */
.back-link {
  display: inline-block;
  margin-top: 25px;
  color: #8b6b44;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 13px;
  transition: color 0.2s ease;
}

.back-link:hover {
  color: #634016;
  text-decoration: underline;
}

/* Adaptación a móviles */
@media (max-width: 750px) {
  .book-detail {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 22px;
  }

  .book-cover {
    min-height: 250px;
  }

  .book-cover img {
    max-height: 350px;
  }

  .book-info h1 {
    font-size: 26px;
  }
}
</style>
