
<template>
  <div class="layout">

    <header class="navbar">

      <!-- LOGO -->
      <NuxtLink to="/" class="logo">
        <span class="logo-icon">📖</span>
        <span>BookShelf</span>
      </NuxtLink>

      <!-- NAVEGACIÓN -->
      <nav class="nav-links">
        <NuxtLink to="/" class="nav-link">
          Inici
        </NuxtLink>

        <NuxtLink to="/search" class="nav-link">
          Cercar
        </NuxtLink>

        <NuxtLink to="/favorites" class="nav-link">
          <span>♡</span> Favorits
        </NuxtLink>
      </nav>

    </header>

    <!-- CONTENIDO DE LA PÁGINA -->
    <main>
      <slot />
    </main>

  </div>
</template>

<style>
/* PALETA GENERAL */
:root {
  --cream: #f8f6f0;
  --dark-brown: #3e342c;
  --sage: #82917b;
  --light-sage: #e9ede5;
  --text-muted: #82796f;
}

/* FONDO */
.layout {
  min-height: 100vh;
  background-color: var(--cream);
  color: var(--dark-brown);
  font-family: 'Georgia', serif;
}

/* NAVBAR */
.navbar {
  height: 76px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fffefa;
  border-bottom: 1px solid #e9e4da;
}

/* LOGO */
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--dark-brown);
  font-size: 24px;
  font-weight: bold;
  letter-spacing: -1px;
}

.logo-icon {
  font-size: 27px;
}

/* LINKS */
.nav-links {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-link {
  position: relative;
  text-decoration: none;
  color: var(--text-muted);
  font-family: Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  padding: 10px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

/* HOVER */
.nav-link:hover {
  color: var(--dark-brown);
  background-color: var(--light-sage);
}

/* LINK ACTIU */
.nav-link.router-link-active {
  color: var(--sage);
  font-weight: bold;
}

/* EVITAR QUE INICI TAMBÉ SURTI ACTIU A TOTES LES RUTES */
.nav-link.router-link-exact-active {
  color: var(--sage);
}

/* CONTINGUT */
main {
  padding: 30px 8%;
}

/* RESPONSIVE */
@media (max-width: 600px) {
  .navbar {
    height: auto;
    padding: 18px 5%;
    flex-direction: column;
    gap: 15px;
  }

  .nav-links {
    width: 100%;
    justify-content: center;
    gap: 2px;
  }

  .nav-link {
    padding: 9px 12px;
  }

  main {
    padding: 20px 5%;
  }
}
</style>