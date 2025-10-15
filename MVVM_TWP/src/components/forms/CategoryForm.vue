<template>
  <form @submit.prevent="categorieSubmit" class="bg-gray-200 shadow-md z-500 rounded-lg p-6 w-full max-w-md mx-auto">
    <!-- Title -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
      <input
        v-model="name"
        type="text"
        class="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        placeholder="Category title"
      />
    </div>

    <!-- Content -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
      <textarea
        v-model="description"
        class="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        placeholder="Description"
      ></textarea>
    </div>

    <!-- Button -->
    <button
      type="submit"
      class="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-500 text-white font-semibold rounded-md flex items-center justify-center gap-2" >
      <i :class="isEdit ? 'fas fa-save' : 'fas fa-plus'"></i>
      {{ isEdit ? "Update" : "Create" }}
    </button>
  </form>
</template>

<script setup>
import { ref, watch } from "vue";
import Swal from "sweetalert2";


const props = defineProps({
  category: {
    type: Object,
    default: null
  }
});;

const emit = defineEmits(["submit"]);

const name = ref("");
const description = ref("");
const isEdit = ref(false);

watch(
  () => props.category,
  (newCategory) => {
    if (newCategory) {
      name.value = newCategory.name|| "";
      description.value = newCategory.description;
      isEdit.value = true;
    } else {
      name.value = "";
      description.value = "";
      isEdit.value = false;
    }
  },
  { immediate: true }
);

function categorieSubmit() {
  if (!name.value.trim() || name.value.trim().length < 3) {
    Swal.fire({
      icon: "error",
      title: "Title is invalid",
      text: " The title is important and must be contain 3 caracters. "
    });
    return;
  }

  emit("submit", {
    name: name.value,
    description: description.value
  });

  Swal.fire({
    icon: "success",
    title: isEdit.value ? "Category successfully updated !" : "Category successfully created !",
    timer: 1500,
    showConfirmButton: false
  });
}

</script>
