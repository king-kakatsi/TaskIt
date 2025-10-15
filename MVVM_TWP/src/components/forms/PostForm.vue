<template>
  <form @submit.prevent="postSubmit" class="bg-gray-100 shadow-md rounded-lg p-6 w-full max-w-md mx-auto">
    <!-- Title -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
      <input
        v-model="title"
        type="text"
        class="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        placeholder="Task title"
      />
    </div>

    <!-- Content -->
    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
      <textarea
        v-model="content"
        class="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
        placeholder="Task description"
      ></textarea>
    </div>

    <!-- Button -->
    <button
      type="submit"
      class="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-500 text-white font-semibold rounded-md flex items-center justify-center gap-2"
    >
      <i :class="isEdit ? 'fas fa-save' : 'fas fa-plus'"></i>
      {{ isEdit ? "Update" : "Create" }}
    </button>
  </form>
</template>

<script setup>
import { ref, watch } from "vue";
import Swal from "sweetalert2";

const props = defineProps({
  post: {
    type: Object,
    default: null
  }
});
const emit = defineEmits(["submit"]);

const title = ref("");
const content = ref("");
const isEdit = ref(false);

//function to clear html tags
function decodeContent(htmlString) {
  const parser = new DOMParser();
  const doc3 = parser.parseFromString(htmlString, "text/html");
  return doc3.body.textContent || "";
}

watch(
  () => props.post,
  (newPost) => {
    if (newPost) {
      title.value = decodeContent(newPost.title.rendered || "");
      content.value = decodeContent(newPost.content.rendered || "");
      isEdit.value = true;
    } else {
      title.value = "";
      content.value = "";
      isEdit.value = false;
    }
  },
  { immediate: true }
);

function postSubmit() {
  if (!title.value.trim()) {
    Swal.fire({
      icon: "error",
      title: "Empty fields",
      text: "Please use valid characters. The title can't be empty."
    });
    return;
  }

  emit("submit", {
    title: title.value,
    content: content.value
  });

  Swal.fire({
    icon: "success",
    title: isEdit.value ? "Post successfully updated !" : "Post successfully created !",
    timer: 1500,
    showConfirmButton: false
  });
}

</script>
