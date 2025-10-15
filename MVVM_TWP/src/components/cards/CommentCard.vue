<template>
  <div class="comment-card h-full bg-gray-100 py-3 px-3 flex flex-col justify-around gap-y-2 rounded-2xl">

    <h4 class=" text-xs px-2 md:px-5 break-all text-gray-700"><b>{{ comment.parent === 0 ? 'commented' : 'replied' }} by {{ comment?.author_name ?? 'anonymous'
    }}</b> on {{ getFullDate(comment.date) }}</h4>

    <div class="flex flex-col gap-y-2">

      <div v-show="!isEditing" class="flex flex-col gap-y-2">


        <p class="form_trigger text-gray-600 bg-gray-200 py-3 px-2 md:px-5 rounded-lg text-sm break-all"
          @click="showEditForm"
          v-html="typeof comment.content === 'string' ? comment.content : comment.content?.rendered">
        </p>


        <!-- _____________ BUTTONS -->
        <div class="flex justify-start px-1 md:px-3 gap-x-3">


          <img alt="edit"
            class="form_trigger cursor-pointer bg-emerald-500 rounded-full w-[20px] md:w-[25px] h-[20px] md:h-[25px] p-[5px] shadow-2xl self-center hover:scale-[105%] duration-300"
            src="@/assets/icons/edit_note.svg" @click="showEditForm" />


            <button class="cursor-pointer bg-pink-700 rounded-full w-[20px] md:w-[25px] h-[20px] md:h-[25px] p-[5px] shadow-2xl self-center hover:scale-[105%] duration-300">

              <img class="brightness-0 invert flex" alt="delete"

            src="@/assets/icons/delete_icon.svg" @click="deleteComment" />
            </button>


          <button
            class="form_trigger cursor-pointer px-3 bg-gray-300 w-auto rounded-lg text-sm  flex items-center gap-x-2 text-xs md:text-sm hover:scale-[105%] duration-300"
            @click="toggleReplyForm">

            <p class="text-xs">reply</p>
            <img alt="view more" class="w-[10px] h-[10px] self-center" src="@/assets/icons/reply.svg" />
          </button>

          <button v-show="hasReplies" @click="toggleRepliesView"
            class=" cursor-pointer px-3 text-emerald-800 py-0 w-auto rounded-lg text-sm flex items-center gap-x-2 text-xs md:text-sm hover:scale-[105%] duration-300">

            <b class="text-xs">{{ showReplies ? 'hide' : 'show' }} replies</b>
            <!-- <img alt="view more" class="w-[20px] h-[20px] self-center" src="@/assets/icons/right_arrow.svg" /> -->
          </button>

        </div>
      </div>

      <CommentForm @true="closeForm" v-show="isEditing || isReplying" :mode="formMode" :comment="comment"
        :postId="comment.post" :parentId="comment.id" />

      <div v-show="showReplies" class="mb-3 bg-gray-100">
        <CommentCard v-for="comment in replies" :comment="comment" :key="comment.id" class=" scale-[.99]" @refresh="refreshReplies"/>
      </div>
    </div>


  </div>

</template>






<script setup>
import { onMounted, ref, watch } from 'vue';
import CommentForm from '../forms/CommentForm.vue';
import { useTwpStore } from '@/stores/twpStore';
import { getFullDate } from '@/helpers/DateHelper';
import Swal from 'sweetalert2';
const store = useTwpStore();


// import { useTwpStore } from '@/stores/twpStore';
// const store = useTwpStore();


// _____________ PROPS AND EMITS _______________
const props = defineProps({

  comment: {
    type: Object,
    required: true,
  }
})

const emit = defineEmits(['refresh']);
// _____________ END - PROPS AND EMITS _______________




// ____________ INIT VALUES ________________

const isEditing = ref(false);
const isReplying = ref(false);
const replies = ref([]);
const triggerRefresh = ref('');
const hasReplies = ref(false);
const showReplies = ref(false);
const formMode = ref('edit');

// ____________ END - INIT VALUES ________________




// ________________ FUNCTIONS _______________

async function deleteComment() {

    Swal.fire({
    title: "Confirm deletion",
    text: "This isn't reversible. Do you really want to continue?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete"
  }).then(async (result) => {
    if (result.isConfirmed) {
      await store.processAndDeleteComment(props.comment.id);
      triggerRefresh.value = 'deletion';
      emit('refresh'); // Notifies the parent
      Swal.fire("Deleted !", "Deletion succeeded", "success");
      
    }
  });
  
}






async function showEditForm() {
  formMode.value = 'edit';
  isEditing.value = true;
  store.currentOpenForm = props.comment.id;
}

function closeForm() {
  formMode.value = 'edit';
  isReplying.value = false;
  isEditing.value = false;
  triggerRefresh.value = 'edit';
  emit('refresh'); // Notifies the parent
}



function toggleRepliesView() {
  showReplies.value = !showReplies.value;
}



function refreshReplies(){
  replies.value = store.getCommentReplies(props.comment.id);
  hasReplies.value = replies.value.length > 0;
}




onMounted(() => refreshReplies())

// const replies = computed(() => store.getCommentReplies(props.comment.id));
// const hasReplies = computed(() => replies.value.length > 0);





watch(() => triggerRefresh.value, () => {

  // if (newValue === 'reply') { // if false (means form has been closed maybe after submit)
  replies.value = store.getCommentReplies(props.comment.id);
  hasReplies.value = replies.value.length > 0;
  // }
})



function toggleReplyForm() {

  formMode.value = !isReplying.value ? 'reply' : 'edit';

  if (!isReplying.value) {
    store.currentOpenForm = props.comment.id;
  }
  isReplying.value = !isReplying.value;
  triggerRefresh.value = 'reply';
}



watch(() => store.currentOpenForm, (newValue) => {
  console.log(newValue);
  if (newValue !== props.comment.id) {

    closeForm();
  }
})

// ________________ END - FUNCTIONS _______________

</script>
