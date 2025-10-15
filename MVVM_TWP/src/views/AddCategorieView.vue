<script setup>
import { onMounted,ref } from "vue";
import { useTwpStore } from "../stores/twpStore";

const store = useTwpStore();

onMounted(async() => {

  await store.getAllCategories();
});

const name = ref("");
const description = ref("");



async function nouveau() {
   await store.processAndCreatecategory({
    name: name.value,
    description:description.value,
  });
   console.log("ouiii");

}
/* async function modifier(id) {
   await store.processAndUpdatecategory(id,"Nouveau modif")
   console.log("ouii");
}
async function remove(id) {
   await store.processAndDeletecategory(id);
   console.log("supprimer");
} */


</script>

<template>

<form @submit.prevent="nouveau">
  <div>
    <label for="" class="mb-3">Nouvelle catégorie</label><br>
    <input type="text" class="mt-3" v-model="name" placeholder="Entrez le titre de la catégorie...">
  </div>
  <div class="mt-3">
    <label for="" class="mb-3">Description</label><br>
    <input type="text" class="mt-4" v-model="description" placeholder="Description...">
  </div>
  <button type="submit" class="align-items-center mt-5  bg-rose-500 font-bold rounded-full text-zinc-50 shadow-xl shadow-blue-500/50 w-25 dark:text-sky-400/100">Ajouter</button>
</form>

</template>
