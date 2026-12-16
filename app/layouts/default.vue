<template>
  <div class="layout">
    <header class="navbar">
      <NuxtLink to="/" class="logo">
        <span class="logo-icon">📖</span>
        <span>BookShelf</span>
      </NuxtLink>

      <nav class="nav-links">
        <NuxtLink to="/" class="nav-link">Inici</NuxtLink>
        <NuxtLink to="/search" class="nav-link">Cercar</NuxtLink>
        <NuxtLink to="/favorites" class="nav-link">♡ Favorits</NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>

<style>
:root {
  --cream: #f7f5ef;
  --dark-brown: #39352e;
  --sage: #78866b;
  --light-sage: #e9ede5;
  --text-muted: #89847a;
  --border: #e9e5dc;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.layout {
  min-height: 100vh;
  background-color: var(--cream);
  color: var(--dark-brown);
  font-family: Georgia, serif;
}

.navbar {
  min-height: 76px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fffefa;
  border-bottom: 1px solid var(--border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--dark-brown);
  font-size: 23px;
  font-weight: bold;
  letter-spacing: -1px;
}

.logo-icon {
  font-size: 25px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  text-decoration: none;
  color: var(--text-muted);
  font-family: Arial, sans-serif;
  font-size: 14px;
  padding: 11px 17px;
  border-radius: 30px;
  transition: 0.2s;
}

.nav-link:hover {
  color: var(--dark-brown);
  background-color: var(--light-sage);
}

.nav-link.router-link-exact-active {
  color: var(--sage);
  background-color: var(--light-sage);
  font-weight: bold;
}

main {
  max-width: 1500px;
  margin: 0 auto;
  padding: 20px 8%;
}

@media (max-width: 600px) {
  .navbar {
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
    padding: 35px 5%;
  }
}
</style>