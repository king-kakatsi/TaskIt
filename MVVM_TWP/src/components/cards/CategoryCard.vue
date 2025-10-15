<template>
  <div class="flex flex-col gap-y-3 p-5 h-[100%] w-100 hover:translate-y-[-40px] duration-200">
    <!-- Header category -->
    <div ref="headerCategory" class="title-block flex gap-x-2 items-center" @click.stop>
      <div ref="titleCategory" class="cursor-pointer flex rounded-full p-1 shadow-lg w-full" :class="color" >

        <div class="flex justify-center items-center rounded-full w-13 self-center px-0 py-3 font-bold text-md border-pink-700 bg-gray-800" @click.stop>
          <img class="w-[15px] h-[15px] self-center brightness-0 invert"  @click="emitEdit" src="@/assets/icons/edit_note.svg" alt="svg_img">
        </div>

        <h2 @click="toggleDescription" class="rounded-full px-5 py-2 font-bold w-full">{{ category?.name }}</h2>
      </div>

      <!-- Buttons -->
      <button ref="addPostButton" class="cursor-pointer p-[9px] rounded-full text-6xl self-conter text-center w-[45px] md:w-[45px] h-[38px] md:h-[38px] shadow-lg" :class="color" @click="toggleForm">
        <img src="@/assets/icons/add_row.svg" alt="add post">
      </button>

      <button ref="deleteCategoryButton" class="cursor-pointer p-[10px] rounded-full bg-pink-700 text-6xl self-conter text-center w-[45px] md:w-[45px] h-[38px] md:h-[38px] shadow-lg" @click="deleteCategory">
        <img src="@/assets/icons/delete_icon.svg" class="brightness-0 invert" alt="delete category">
      </button>
    </div>

    <!-- Description -->
    <div v-show="isDescriptionVisible" :class="`category-description flex w-full flex-col rounded-3xl text-sm px-5 py-3 gap-y-2 ${color}`">
      <p class="font-bold">Description:</p>
      <p class="break-all">{{ category?.description ?? '-- No description --' }}</p>
    </div>

    <!-- Posts -->
    <div class="main-block w-60 flex w-full flex-col rounded-3xl h-full px-5 py-10 gap-y-3 shadow-lg overflow-y-auto" :class="color">
      <!-- Form -->
      <PostForm v-if="showForm" :post="editingPost" @submit="createNew" class="mb-2" />

      <draggable
      v-model="posts"
      group="posts"
      item-key="id"
      @change="onDragChange"
      class="flex flex-col gap-y-3">
      <template #item="{element}">
        <PostCard
        :post="element"
        @edit="showEdit(element)"
        @delete="remove(element.id)"
        />
      </template>
    </draggable>
    </div>


    <!-- Form catégorie -->
    <CategoryForm
      v-if="showForm && editingCategorie"
      :category="editingCategorie"
      @submit="createNewCategory"
      class="mb-6 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 "
    />
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue';
import PostCard from './PostCard.vue';
import PostForm from '../forms/PostForm.vue';
import CategoryForm from '../forms/CategoryForm.vue';
import Swal from 'sweetalert2';
import { useTwpStore } from '@/stores/twpStore';
import draggable from "vuedraggable";
import { updateWithApi } from '@/services/apiService';
// import { vScrollReveal } from 'vue-scroll-reveal';

const store = useTwpStore();


const headerCategory = ref(null);
const addPostButton = ref(null);
const deleteCategoryButton = ref(null);
const titleCategory = ref(null);





const props = defineProps({
  category: {
    type: Object,
    required: true
  },
  color: {
    type: String,
    required: true
  },
});

const posts = ref([]);
const isDescriptionVisible = ref(false);
const showForm = ref(false);
const editingPost = ref(null);
const editingCategorie = ref(null);

const emit = defineEmits(["edit"]);

function emitEdit() {
  emit('edit', props.category);
}

onMounted(async () => {
  posts.value = await store.getAllPostsByCategory(props.category.id);



  // ANIMATIONS
 /*  if (titleCategory.value) vScrollReveal.mounted(titleCategory.value, {
    value: animatefromLeft()
  });

  if (addPostButton.value) vScrollReveal.mounted(addPostButton.value, {
    value: animatefromRight()
  });

  if (deleteCategoryButton.value) vScrollReveal.mounted(deleteCategoryButton.value, {
    value: animatefromRight()
  }); */
});




function toggleDescription() {
  isDescriptionVisible.value = !isDescriptionVisible.value;
}

function deleteCategory() {
  Swal.fire({
    title: "Delete the category ?",
    text: "This action is none reversible.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Oui, Delete !"
  }).then(async (result) => {
    if (result.isConfirmed) {
      await store.processAndDeletecategory(props.category.id);
      Swal.fire("Delete !", "Category Deleted.", "success");
    }
  });
}

// creating or updating a post
async function createNew(data) {
  if (editingPost.value) {
    await store.processAndUpdatePost(editingPost.value.id, data.title, data.content);
  } else {
    // creating
    await store.processAndCreatePost(data.title, data.content, props.category.id);
  }
  posts.value = await store.getAllPostsByCategory(props.category.id); // refresh
  showForm.value = false;
  editingPost.value = null;
}

// creating or updating a category
async function createNewCategory(data) {
  if (editingCategorie.value) {
    // editing
    await store.processAndUpdatecategory(editingCategorie.value.id, data.name, data.description);
  } else {
    // creating
    await store.processAndCreatecategory(data.name, data.description);
  }
  showForm.value = false;
  editingCategorie.value = null;
}

// open the form in edit mode (post)
function showEdit(post) {
  editingPost.value = post;
  showForm.value = !showForm.value;
}


// delete a post
function remove(id) {
  Swal.fire({
    title: "Delete the post ?",
    text: "This action is none reversible.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, Delete !"
  }).then(async (result) => {
    if (result.isConfirmed) {
      await store.processAndDeletePost(id);
      posts.value = await store.getAllPostsByCategory(props.category.id); // refresh
      Swal.fire("Delete !", "The task has been delete.", "success");
    }
  });
}

//function to open and close the form with the same button
function toggleForm() {
  if (!showForm.value) {
    editingPost.value = null;
    showForm.value = true;
  } else {
    showForm.value = false;
    editingCategorie.value = null;
  }
}


// New function update to manage drag & drop
async function onDragChange(event) {
  // event.added exists if a post has been moved to THIS category
  if (event && event.added) {
    const movedPost = event.added.element; // the post moved
    const newCategoryId = props.category.id; // the target category id

    // Direct call to the WordPress API to update the post category
    const result = {
      title: movedPost.title.rendered,
      content: movedPost.content.rendered,
      status: movedPost.status,
      categories: [newCategoryId]  // change of category
    };

    try {
      // updateWithApi
      await updateWithApi("posts/", movedPost.id, result);

      // Reload posts from the target category
      posts.value = await store.getAllPostsByCategory(props.category.id);

      console.log(`Post ${movedPost.id} has been moved ${newCategoryId}`);
    } catch (error) {
      console.error("Error to the move :", error);
    }
  }
}




// Animations
/*
function animatefromBottom(){
  return {
    distance: '30px',
    scale: 0.9,
    opacity: 0.85,
  }

}

function animatefromLeft(){

  return {
    origin: "left",
    distance: '30px',
    scale: 0.9,
    opacity: 0.85,
  }
}

function animatefromRight(){

  return {
    origin: "right",
    distance: '30px',
    scale: 0.9,
    opacity: 0.85,
  }
}
 */
</script>
