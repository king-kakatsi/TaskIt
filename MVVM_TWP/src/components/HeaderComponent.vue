<template>
  <nav
    class=" navbar w-full flex items-center justify-between px-4 py-3 shadow-md transition-colors duration-300" :class="isDark" >
    <div class="container mx-auto flex items-center justify-between">
      <!-- Brand -->
      <router-link class="font-bold text-lg flex items-center gap-2 hover:text-emerald-800 duration-300 transition" to="/" >

       <img src="@/assets/logo.svg" class="w-6" alt="">
       <h1 class="font-extrabold text-2xl">TaskIT</h1>

      </router-link>

      <!-- Toggle mode -->
      <button type="button"
        class="cursor-pointer p-2 rounded-md border border-gray-300 hover:bg-gray-10 dark:border-gray-600 dark:hover:bg-gray-300 transition" @click="toggleTheme" >
        <i :class="isDark ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-gray-600'"></i>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from "vue";

const isDark = ref(false);

// Load previous theme from localStorage
onMounted(() => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    isDark.value = true;
    document.body.classList.add("dark-mode");
  }
});

function toggleTheme() {
  isDark.value = !isDark.value;

  if (isDark.value) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
}
</script>
