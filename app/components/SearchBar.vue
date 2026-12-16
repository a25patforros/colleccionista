<template>
  <form @submit.prevent="$emit('search')" class="searchForm">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      type="text"
      placeholder="Escribe el título de un libro..."
    >

    <button type="submit" :disabled="loading || !modelValue.trim()">
      Buscar
    </button>
  </form>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
});

defineEmits(['update:modelValue', 'search']);

</script>

<style scoped>
.searchForm {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 450px;
  margin: 0 0 30px 0;
}

/* CAMPO DE BÚSQUEDA */
.searchForm input {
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

.searchForm input::placeholder {
  color: #bdb0a5;
}

.searchForm input:focus {
  border-color: #634016ec;
}

/* BOTÓN */
.searchForm button {
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  background-color: #634016ec;
  color: white;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.searchForm button:hover:not(:disabled) {
  background-color: #79552d;
}

.searchForm button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>