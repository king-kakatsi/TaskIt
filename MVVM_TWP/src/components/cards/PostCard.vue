<template>
  <div class="relative bg-gray-800 shadow-lg rounded-xl p-4 mb-3 w-full transition hover:shadow-xl hover:bg-gray-900 hover:scale-[1.02] duration-100 cursor-pointer" @click="$router.push(`/posts/${post.id}`)" >
    <!-- Buttons Edit / Delete -->
    <div class="absolute top-2 right-2 flex gap-3" @click.stop>
      <button
        class="text-yellow-500 hover:text-yellow-600"
        @click="$emit('edit', post.id)"
        title="Edit"
      >
        <i class="fas fa-pen text-gray-400"></i>
      </button>
      <button
        class="text-red-600 hover:text-red-700"
        @click="$emit('delete', post.id)"
        title="Delete"
      >
        <i class="fas fa-trash text-pink-700"></i>
      </button>
    </div>

    <!-- Title -->
    <h2 class="font-semibold text-lg text-gray-300  mb-2 pr-12 truncate">
      {{ post?.title?.rendered }}
    </h2>

    <!-- Content -->
    <p class="text-sm text-gray-400 line-clamp-3" v-html="post.content.rendered"></p>
  </div>
</template>


<script setup>
// import { computed } from 'vue'
// import { useTwpStore } from '@/stores/twpStore'

defineProps({
  post: {
    type: Object,
    required: true,
  },
})

// const store = useTwpStore()

// const categoryName = computed(() => {
//   if (!post.categories || post.categories.length === 0) {
//     return "Sans catégorie";
//   }
//   return store.getCategoryName(post.categories[0]);
//  });
</script>
