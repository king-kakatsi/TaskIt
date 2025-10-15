

// import { validateText } from '@/helpers/validationHelper';
import { validateText } from '@/helpers/validationHelper';
import { createcategory, updatecategory } from '@/models/categoryModel';
import { fetchAllFromApi, storeWithApi, updateWithApi, deleteWithApi } from '@/services/apiService';
import { fetchFromLocalStorage, saveInLocalStorage } from '@/services/LocalStorageService';
import { ref } from 'vue'







/**
  *
  * @param {string} name
  * @param {string} description
  * @returns category object
  */
export function searchcategory(value){

  try{

    if (value && value.trim() !== '') {
      return categories.value.filter((category) =>{
        const searchHelper = category.name + category.description;
        return searchHelper.toLowerCase().includes(value.toLowerCase())
      });

    } else {
      return null;
    }
  } catch (ex){

    console.log(ex);
    return null;
  }
}

export async function refreshFromApi(){

  isAnimActive.value = true;

  try{

    const result = await fetchAllFromApi ('categories')

    if (result !== false ){
      categories.value = result;
      saveInLocalStorage('twp_categories', categories.value);
    }

    isAnimActive.value = false;
    return result;

  } catch (ex){

    console.log(ex);
    isAnimActive.value = false;
    return false;
  }
}

export async function refreshFromLocal(){


  let result;
  try{

    result = fetchFromLocalStorage('twp_categories');
    if (result !== false && result.length > 0){
      categories.value = result;
    }
    return result;

  } catch (ex){

    console.log(ex);
    return false;
  }
}


export async function getAllCategories(){


  let result;
  result = await refreshFromApi();

  if (result !== false){
    return result;

  } else {
    result = fetchFromLocalStorage('twp_categories');
    if (result !== false) categories.value = result;
    return result;
  }
}

export function getcategory(id){

  const resultArray = isExists(id);
  if (resultArray !== false) return resultArray[0];
  return false;
}

export async function processAndCreatecategory(name, description){
  isFormAnimActive.value = true;

  try{

    if (validateText(name)){
      const newcategory = createcategory(name, description);

      const result = await storeWithApi('categories/',newcategory);

      if (result !== false){

        newcategory.id = result.id;
        console.log(newcategory);

        categories.value.push(newcategory);
        saveInLocalStorage('twp_categories', categories.value);

        isFormAnimActive.value = false;
        return true;
      }

      isFormAnimActive.value = false;
      return false;
    }

    isFormAnimActive.value = false;
    return false;
  } catch (ex){

    console.log(ex);
    isFormAnimActive.value = false;
    return false;
  }
}


export async function processAndUpdatecategory(id, name, description ){
  isFormAnimActive.value = true;

  try{
    console.log(validateText(name));
    console.log(name);
    if (validateText(name)){
      const resultArray = isExists(id);

      if (resultArray !== false){
        let thiscategory = resultArray[0];
        let foundAt = resultArray[1];

        thiscategory = updatecategory(name, description, thiscategory);

        const result = await updateWithApi('categories/',thiscategory.id, thiscategory);
        if (result !== false){

          categories.value[foundAt] = thiscategory;
          saveInLocalStorage('twp_categories', categories.value);

          isFormAnimActive.value = false;
          return true;
        }

      } else {
        console.log("This category doesn't exists");
      }

      isFormAnimActive.value = false;
      return false;
    } else {

      isFormAnimActive.value = false;
      return false;
    }
  } catch (ex){

    console.log(ex);
    isFormAnimActive.value = false;
      return false;
  }
}


export async function processAndDeletecategory(id){
  isAnimActive.value = true;

  try{

    const resultArray = isExists(id);
    if (resultArray !== false){

    let foundAt = resultArray[1];
    console.log(categories.value);

    const result = await deleteWithApi('categories/',id + '?force=true');
    console.log('from delete', result)

    if(result !== false){
      categories.value.splice(foundAt, 1);

      saveInLocalStorage('twp_categories', categories.value);

      isAnimActive.value = false;
      return true;
    }

  } else {

    isAnimActive.value = false;
    console.log("This category doesn't exists");
  }

  isAnimActive.value = false;
  return false;

  } catch(ex){

    console.log(ex);
    isAnimActive.value = false;
    return false;
  }
}


export async function DeleteAllcategories(){

  isAnimActive.value = true;

  try{


    for(let category of categories.value){
      // await processAndDeletecategory(category.id);
      processAndDeletecategory(category.id);
    }
    categories.value = [];
    saveInLocalStorage('twp_categories', categories.value);

    isAnimActive.value = false;
    return true;

  } catch (ex){

    console.log(ex);
    return false;
  }
}


export function isExists(id){

  if (id != null && categories.value != null && categories.value.length > 0){
    let foundAt = -1;
    for(let category of categories.value){

      foundAt++;

      if (category.id === id) {
        return [category, foundAt];
      }
    }
    return false;

  } else {
    return false;
  }
}



export function usecategory() {
  return {
    categories,
    isAnimActive,
    isFormAnimActive,


    refreshFromApi,
    searchcategory,
    getcategory,
    getAllCategories,
    processAndCreatecategory,
    processAndUpdatecategory,
    processAndDeletecategory,
    DeleteAllcategories,
    isExists
  }
}





const categories = ref([]);
const isAnimActive = ref(false);
const isFormAnimActive = ref(false);

