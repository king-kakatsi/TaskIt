
<template>

  <div class="relative">

    <!-- // %%%%%%%%%%%%% MINIMIZE FORM BUTTON %%%%%%%%%%%%%%% -->
    <div @click="closeForm" v-if="mode !== 'create'"
      class="cursor-pointer absolute right-0 mt-2 mr-2 md:mt-1 lg:mt-0 p-1 rounded-full bg-gray-200 text-6xl text-center w-[25px] md:w-[30px] h-[25px] md:h-[30px]"
      >
      <img src="@/assets/icons/close.svg" alt="close form">
    </div>
    <!-- // %%%%%%%%%%%%% END - MINIMIZE FORM BUTTON %%%%%%%%%%%%%%% -->



    <!-- // %%%%%%%%%%%%%%% FORM %%%%%%%%%%% -->
    <div ref="post_it_form" class="post-it-form h-full bg-gray-200 rounded-2xl py-1 px-3 self-center flex gap-x-3"
      >


      <!-- // CONTENT  -->
      <div class="flex flex-col mt-4 mb-3 w-full">

        <label for="content" class="text-gray-700 font-bold w-[1px] h-[1px] text-[1px] m-[-1px] p-[-1px] text-lg">Comment</label>

        <textarea v-model="commentContent"
          class="flex-1 w-full border-0 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:text-[16px] duration-300"
          name="content" id="content" cols="30" rows="2"
          :placeholder="`You can provide ${commentPlaceHolder} here`"></textarea>

      </div>
      <!-- // END - CONTENT  -->


      <!-- // SUBMIT BUTTON -->
       <div class="flex justify-end mb-2">

        <button class="submit-button bg-emerald-500 self-end font-bold text-white mt-3 mx-0  rounded-full p-2 flex items-center gap-x-3 " @click="onSubmit" type="submit">

          <!-- <p class="text-sm">send</p> -->
           <img src="@/assets/icons/send.svg" class="brightness-0 invert w-[20px] md:w-[25px] h-[20px] md:h-[25px]" alt="send comment">

        </button>
      </div>
      <!-- // END - SUBMIT BUTTON -->

    </div>
    <!-- // %%%%%%%%%%%%%%% END - FORM %%%%%%%%%%% -->

  </div>

</template>






<script setup>

import { useTwpStore } from '@/stores/twpStore';
import { ref, watch } from 'vue';
import Swal from 'sweetalert2';
const store = useTwpStore();


// _____________ PROPS _______________
const props = defineProps({

  mode: {
    type: String,
    required: false,
    default: 'create'
  },

  comment: {
    type: Object,
    required: false
  },

  // selfId: {
  //   type: Number,
  //   required: false
  // },

  postId: {
    type: Number,
    required: false,
    default: 1 // TO REMOVE
  },

  parentId: {
    type: Number,
    required: false,
    default: 0
  },
})
// _____________ END - PROPS _______________



// ____________ INIT VALUES ________________

const isClosed = defineEmits(['true', 'false']);


const commentContent = ref('');

commentContent.value = props.comment?.content?.rendered?.replace('<p>', '').replace('</p>', '')


const commentPlaceHolder = ref('comment');

// ____________ END - INIT VALUES ________________


watch(()=> props.mode, ()=>{

  if (props.mode === 'edit') {

    commentContent.value = props.comment?.content?.rendered?.replace('<p>', '').replace('</p>', '');
    commentPlaceHolder.value = props.mode === 'edit';
  } else {
    commentContent.value = '';
    commentPlaceHolder.value = props.mode === 'reply' ? 'reply' : 'comment'
  }
});

// ________________ FUNCTIONS _______________

/**
 * **Is triggered when we click on send button**
 * Creates or updates
 */
async function onSubmit() {
console.log(props.postId)
  let result;
  if (props.mode === 'create' || props.mode === 'reply') {

    result = await store.processAndCreateComment(
      commentContent.value,
      props.postId,
      props.parentId
    );

  } else {

    result = await store.processAndUpdateComment(
      props.comment.id,
      commentContent.value
    );
  }


  if (result) {
    console.log('Operation succeeded');
    Swal.fire({
      icon: "success",
      title: "Operation succeeded !",
      timer: 1500,
      showConfirmButton: false
    });


    commentContent.value = props.mode === 'create' || props.mode === 'reply' ? '' : commentContent.value;
    closeForm();

  } else {

      Swal.fire({
        icon: "error",
        title: "Empty field",
        text: "Please use valid characters"
      });

    // console.log('Operation failed. Please check your connection and try again.');
  }
}





/**
 * **Closes the form**
 */
function closeForm() {
  isClosed('true');
}




window.addEventListener('keydown', (e)=> {
  if (e.code === "Escape") {
    document.getElementById('content').blur();
    closeForm();
  }
});


// ________________ END - FUNCTIONS _______________

</script>
