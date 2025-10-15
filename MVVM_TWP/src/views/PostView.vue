<template>
  <div :class="`post-div relative ${getRandomValue(colors)} shadow-md rounded-3xl transition hover:shadow-lg max-w-3xl mx-auto`">
    <!-- Buttons -->
    <div class="p-15">

      <div class="absolute top-4 right-4 flex gap-0">
        <button class="scale-[.7] text-black hover:text-black bg-emerald-200 py-2 px-3 rounded-full shadow-md hover:scale-[.9] duration-300" @click="showForm = !showForm">
          <i class="fas fa-pen text-[13px] text-black"></i> {{ showForm ? "Cancel" : "" }}
        </button>

        <button class="scale-[.7] text-white hover:text-gray-100 bg-pink-700 py-2 px-3 rounded-full shadow-md hover:scale-[.9] duration-300" @click="deletePost">
          <i class="fas fa-trash text-[13px]"></i>
        </button>

        <button class="scale-[.7] text-white hover:text-gray-100 bg-gray-600 py-2 px-3 rounded-full shadow-md hover:scale-[.9] duration-300" @click="goBack">
          <i class="fas fa-times text-[13px]"></i>
        </button>
      </div>

      <!-- Post detail -->
      <h2 class="text-3xl font-bold text-gray-800 mb-4 pt-15 break-all">{{ post?.title.rendered }}</h2>
      <div class="prose max-w-none text-gray-600 mb-6 break-all" v-html="post?.content.rendered"></div>

      <!-- Edit Form  -->
      <PostForm v-if="showForm" :post="post" @submit="updatePost" class="absolute z-1000 top-50 left-1/2 transform -translate-x-1/2"/>
      <div v-if="showForm" :post="post" @click="showForm = !showForm" class="rounded-3xl absolute w-full h-full bg-gray-300/50 top-0 z-999 left-0 "></div>
    </div>

    <CommentListview :reviewId="post?post.id : 0" class="bg-gray-50 rounded-2xl" />
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTwpStore } from "@/stores/twpStore";
import PostForm from "@/components/forms/PostForm.vue";
import Swal from "sweetalert2";
import { updateWithApi } from "@/services/apiService";
import CommentListview from "@/components/CommentListview.vue";
import { getRandomValue } from "@/helpers/listHelper";

const route = useRoute();
const router = useRouter();
const store = useTwpStore();
const post = ref(null);
const showForm = ref(false);

onMounted(async () => {
  post.value = await store.getPost(route.params.id);
  await store.getAllComments();
  console.log(post.value.id);
});



async function updatePost(data) {
  if (!post.value) return;

  const result = {
    title: data.title,
    content: data.content,
    status: post.value.status
  };
  const success = await updateWithApi("posts/", post.value.id, result);
  if (success) {
    Swal.fire({
      icon: "success",
      title: "Task updated",
      timer: 1500,
      showConfirmButton: false
    });
    post.value = await store.getPost(route.params.id); // reload the post after update
    showForm.value = false;
  } else {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "The update failed."
    });
  }
}


function deletePost() {
  Swal.fire({
    title: "Confirm deletion",
    text: "Do you really want to delete this task ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete"
  }).then(async (result) => {
    if (result.isConfirmed) {
      await store.processAndDeletePost(post.value.id);
      Swal.fire("Deleted!", "The task has been deleted.", "success");
      router.push("/");
    }
  });
}


function goBack() {
  router.push("/");
}



const colors = [
  'bg-green-50',
  'bg-emerald-50',
  'bg-red-50',
  'bg-amber-50',
  'bg-blue-50',
  'bg-purple-50'
]
</script>
