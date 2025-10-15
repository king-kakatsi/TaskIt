

<template>

  <div class=" ">




  <CategoriesListview class="" />



    <!-- </div> -->


  </div>

<!--
  <CommentListview :postId="9"/>
 -->

</template>

<script setup>

import CategoriesListview from '@/components/CategoriesListview.vue';
import { onMounted } from "vue";
// import { useTwpStore } from "@/stores/twpStore";
// import PostForm from "@/components/forms/PostForm.vue";
// import PostCard from "@/components/cards/PostCard.vue";
// import Swal from "sweetalert2";

// const store = useTwpStore();

onMounted(async () => {
  // await store.getAllPosts();
});




</script>
