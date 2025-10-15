<template>
  <div class="relative w-full min-h-[70vh]">
    <!-- Background -->
    <div
      :class="`h-full w-full rounded-3xl absolute z-[-1000] bg-[url(${getRandomValue(backgrounds)})] bg-no-repeat bg-cover`"
    ></div>

    <!-- Overlay -->
    <div class="h-full w-full bg-black/50 absolute z-[-100] rounded-3xl"></div>

    <div class="flex gap-x-6 p-5 flex-col md:flex-row gap-y-3 w-full">
      <p class="text-lg text-center md:text-start md:text-xl font-bold text-white">Your lists</p>

      <div class="flex gap-x-5">
        <button
          class="cursor-pointer px-3 py-3 md:py-0 font-bold w-full md:w-auto text-white rounded-lg justify-center bg-pink-700 text-xs flex items-center gap-x-2 hover:scale-[105%] duration-300"
          @click="deleteAllCategories"
        >
          <img
            alt="delete all"
            class="w-[16px] md:w-[20px] h-[16px] md:h-[20px] self-center brightness-0 invert"
            src="@/assets/icons/delete_icon.svg"
          />
          Delete all
        </button>

        <button
          class="cursor-pointer px-3 py-0 font-bold w-full md:w-auto text-white rounded-lg bg-emerald-500 text-xs flex items-center justify-center gap-x-2 hover:scale-[105%] duration-300"
          @click="toggleForm"
        >
          <img
            alt="ad category"
            class="w-[16px] md:w-[20px] h-[16px] md:h-[20px] self-center brightness-0 invert"
            src="@/assets//icons/add-column-svgrepo-com.svg"
          />
          Add list
        </button>
      </div>
    </div>

    <!-- Form -->

    <CategoryForm
      v-if="showForm"
      :category="editingCategorie"
      @submit="createNew"
      class=" absolute top-1/2 left-1/2 transform z-1000 -translate-x-1/2 -translate-y-1/2"
    />
    <div v-if="showForm" :category="editingCategorie" @click="showForm = !showForm" class="rounded-3xl absolute w-full h-full bg-gray-300/20 top-0 z-999 left-0 "></div>

    <!-- List -->
    <div
      v-show="!store.isAnimActive"
      class="min-h-[70vh] flex overflow-x-auto [scrollbar-width:none] bg-black/10 rounded-3xl pt-15 pb-5 justify-around"
    >
      <CategoryCard
        v-for="category in store.categories"
        :key="category?.id"
        :category="category"
        :color="getRandomValue(colors)"
        @edit="showEditCategorie"
      />
    </div>

    <!-- // %%%%%%%%%%%%%% ANIM %%%%%%%% -->
    <Vue3Lottie
      v-show="store.isAnimActive"
      ref="customControl"
      :animationData="loadingJSON"
      :height="200"
      :width="200"
      :loop="true"
      :speed="2"
      :autoPlay="true"
      :pauseAnimation="true"
      class="rounded-full"
    />
    <!-- // %%%%%%%%%%%%%% END - ANIM %%%%%%%% -->
  </div>
</template>

<script setup>
import loadingJSON from '../assets/loading_animation_2.json'
import CategoryCard from '@/components/cards/CategoryCard.vue'
import { useTwpStore } from '@/stores/twpStore'
import { onMounted, ref } from 'vue'
import CategoryForm from './forms/CategoryForm.vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { getRandomValue } from '@/helpers/listHelper'

const store = useTwpStore()
const showForm = ref(false)
const editingCategorie = ref(null)
const router = useRouter()

onMounted(async () => {
  // setTimeout(()=>{}, 2000); // wait for next cycle
  await store.getAllCategories()
})

async function createNew(data) {
  if (editingCategorie.value) {
    // édition
    await store.processAndUpdatecategory(editingCategorie.value.id, data.name, data.description)
  } else {
    // création
    await store.processAndCreatecategory(data.name, data.description)
  }
  showForm.value = false;
  editingCategorie.value = null;
}


function showEditCategorie(category) {
  //if form already open, we close
  if (editingCategorie.value && editingCategorie.value.id === category.id){
    editingCategorie.value = null; 
    showForm.value = false;
  } 
  //otherwise open
  else {
    editingCategorie.value = category; //  skips the selected category
    showForm.value = true; //  open the pre-filled form
  }
  
}

function toggleForm() {
  if (!showForm.value) {
    editingCategorie.value = null //reset category on opening
    showForm.value = true;
  } else {
    showForm.value = false;
    editingCategorie.value = null;
  }
}

async function deleteAllCategories() {
  Swal.fire({
    title: 'Confirm the delete',
    text: "This isn't reversible. Only the 'Uncategorized' category will remain. Do you really want to continue?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete',
  }).then(async (result) => {
    if (result.isConfirmed) {
      await store.DeleteAllcategories();
      await store.DeleteAllPosts();

      Swal.fire('Deleted !', 'Deletion succeeded', 'success')
      router.push('/')
    }
  })
}

const backgrounds = [
  'https://images.pexels.com/photos/1558691/pexels-photo-1558691.jpeg',
  'https://images.pexels.com/photos/733857/pexels-photo-733857.jpeg',
  'https://images.pexels.com/photos/163166/coffee-envelopes-work-desk-notebook-163166.jpeg',
  'https://plus.unsplash.com/premium_photo-1673001563534-88f2b9406fbd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cGxhbm5lcnxlbnwwfHwwfHx8MA==',
  'https://images.pexels.com/photos/295826/pexels-photo-295826.jpeg',
  'https://images.pexels.com/photos/1172847/pexels-photo-1172847.jpeg',
  'https://images.pexels.com/photos/3361483/pexels-photo-3361483.jpeg',
]

const colors = [
  'bg-green-50',
  'bg-emerald-50',
  'bg-red-50',
  'bg-amber-50',
  'bg-blue-50',
  'bg-purple-50',
]
</script>
