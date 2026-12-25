
# 📚 BookShelf

**Descobreix llibres i troba la teva pròxima lectura.**

BookShelf és una aplicació web desenvolupada amb **Nuxt 4 i Vue 3** que permet descobrir llibres, cercar títols, consultar informació detallada i desar llibres preferits.

L'aplicació utilitza l'API pública de [Open Library](https://openlibrary.org/) per obtenir la informació dels llibres.

---

## ✨ Funcionalitats

- 🏠 **Inici:** mostra una selecció de llibres populars.
- 🔎 **Cerca:** permet cercar llibres per títol.
- 📖 **Detall:** mostra informació de cada llibre.
- ♡ **Preferits:** permet afegir i eliminar llibres d'una llista personal.

---

## 🛠️ Tecnologies utilitzades

- **Nuxt 4:**
- **Vue 3:**
- **JavaScript:**
- **Axios:**
- **Pinia:**
- **Open Library API:**
- **CSS:**

---

## 🚀 Instal·lació i execució

### 1. Clonar el repositori

```bash
git clone URL_DEL_REPOSITORI
```

### 2. Entrar a la carpeta del projecte

```bash
cd app
```

### 3. Instal·lar les dependències

```bash
npm install
```

### 4. Executar el projecte

```bash
npm run dev
```

L'aplicació estarà disponible normalment a:

```text
http://localhost:3000
```

Si el port està ocupat, Nuxt pot utilitzar un altre port disponible i mostrar-lo al terminal.

---

## 📁 Estructura del projecte

```text
app/
├── app.vue
├── layouts/
│   └── default.vue
├── pages/
│   ├── index.vue
│   ├── search.vue
│   ├── favorites.vue
│   └── item/
│       └── [id].vue
├── components/
│   ├── ItemCard.vue
│   └── SearchBar.vue
├── services/
│   └── communicationManager.js
├── composables/
│   ├── useSearch.js
│   └── useItem.js
└── stores/
    └── favoritesStore.js

nuxt.config.ts
package.json
README.md
```

---

## 🧩 Organització i responsabilitats

El projecte està organitzat separant la presentació, la lògica de l'aplicació i la comunicació amb l'API.

### CommunicationManager

**Fitxer:** `app/services/communicationManager.js`

S'encarrega de centralitzar les peticions HTTP a Open Library mitjançant Axios.

Conté els mètodes per:

- Obtenir llibres.
- Cercar llibres.
- Consultar els detalls d'un llibre mitjançant el seu identificador.

### Composables

Els composables contenen la lògica reutilitzable de l'aplicació.

**`useSearch.js`**

Gestiona la lògica de cerca de llibres:

- Consulta el CommunicationManager.
- Desa els resultats.
- Controla els estats de càrrega i error.
- Gestiona el text introduït per l'usuari.

**`useItem.js`**

Gestiona la consulta dels detalls d'un llibre:

- Rep l'identificador del llibre.
- Utilitza el CommunicationManager per consultar l'API.
- Integra `useAsyncData()` per gestionar la càrrega d'informació.

### Pinia

**Fitxer:** `app/stores/favoritesStore.js`

S'utilitza per gestionar els llibres preferits de manera global.

L'store permet:

- Afegir llibres als preferits.
- Eliminar llibres dels preferits.
- Comprovar si un llibre ja està desat.
- Consultar la llista de preferits.
- Evitar que un mateix llibre s'afegeixi diverses vegades.

## ⚡ Ús de useAsyncData() i SSR

A BookShelf utilitzem `useAsyncData()` al composable `useItem.js`, encarregat de carregar la informació completa d'un llibre.

Aquest composable rep l'identificador del llibre i realitza la petició utilitzant el mètode `getItemById()` del CommunicationManager.

S'utilitza `useAsyncData()` perquè permet integrar la petició asíncrona amb el sistema de renderització de Nuxt.

En canvi, la cerca utilitza el composable `useSearch.js` i realitza la petició quan l'usuari envia el formulari de cerca.

---

## 🌐 API utilitzada

**Open Library API**

Documentació: https://openlibrary.org/developers/api
