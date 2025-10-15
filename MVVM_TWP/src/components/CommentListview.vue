
<template>
  <div class="flex flex-col gap-y-3 px-4 py-7">
    <h2 class="font-bold text-xl md:text-xl">All comments</h2>

    <CommentForm class="mb-7" :postId="props.postId"/>
    <CommentCard v-for="comment in store.comments?.filter((comment) => comment.parent === 0 && comment.post === postId)" :comment="comment" :key="comment.id" class="mb-6"/>
  </div>
</template>


<script setup>
import CommentCard from '@/components/cards/CommentCard.vue';
import CommentForm from '@/components/forms/CommentForm.vue';


// import { onMounted } from 'vue';
import { useTwpStore } from '@/stores/twpStore';
const store = useTwpStore();

// const postComments = ref([]);





// _____________ PROPS _______________
const props = defineProps({

  postId: {
    type: Number,
    required: true
  },

})
// _____________ END - PROPS _______________



// onMounted(async ()=> {


// });


// watch(()=> store.comments, ()=>{
//   console.log('hey');
//   postComments.value = store.comments.filter((comment) => comment.parent === 0);
// })


</script>
