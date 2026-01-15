<template>
  <div class="layout">
    <header class="center">
      <ccm-topbar />
    </header>
    <main class="layout-main">
      <slot />
    </main>
    <ccm-footer class="layout-footer" />
  </div>
</template>

<style>
.layout {
  min-height: 100svh;
  display: flex;
}

.center {
  width: fill-available;
}

.layout-header {
}

.layout-main {
}

.layout-footer {
}
</style>
