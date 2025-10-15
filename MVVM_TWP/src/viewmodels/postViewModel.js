// import { validateText } from '@/helpers/validationHelper';
import { createPost, updatePost } from '@/models/postModel';
import { fetchAllFromApi, storeWithApi, updateWithApi, deleteWithApi } from '@/services/apiService';
import { fetchFromLocalStorage, saveInLocalStorage } from '@/services/localStorageService';
import { ref } from 'vue'

// %%%%%%%%%%%%%%%%% VARIABLES %%%%%%%%%%%%%%%%
const posts = ref([]);
const isAnimActive = ref(false);
const isFormAnimActive = ref(false);
// %%%%%%%%%%%%%%%%% END - VARIABLES %%%%%%%%%%%%%%%%


async function refreshFromApi(){

  isAnimActive.value = true;

  try{

    const result = await fetchAllFromApi ('posts/')

    if (result !== false ){
      posts.value = result;
      saveInLocalStorage('twp_posts', posts.value);
    }

    isAnimActive.value = false;
    return result;

  } catch (ex){

    console.log(ex);
    isAnimActive.value = false;
    return false;
  }
}



// %%%%%%%%%%%%%%% GET ALL POSTS %%%%%%%%%%%%%%%
async function getAllPosts() {
    /* const data = await fetchAllFromApi("posts");
    if (data) posts.value = data;
    console.log(posts.value);
    return posts.value; */

  let result;
  result = await refreshFromApi();

  if (result !== false){
    return result;

  } else {
    result = fetchFromLocalStorage('twp_posts');
    if (result !== false) posts.value = result;
    return result;
  }
}
// %%%%%%%%%%%%%%% END - GET ALL POSTS %%%%%%%%%%%%%%%

// %%%%%%%%%%%%%%% GET A POST %%%%%%%%%%%%%%%

/**
 * @param {number} id
 */

async function getPost(id) {
    const data = await fetchAllFromApi(`posts/${id}`);
    return data || null;
}

// %%%%%%%%%%%%%%% END - GET A POST-IT %%%%%%%%%%%%%%%


// %%%%%%%%%%%%%%% CHECK AND CREATE POST %%%%%%%%%%%%%%%
/**
 * @param {string} title
 * @param {string} content
 * @param {number} category
 */

async function processAndCreatePost(title, content, category) {
    const newPost = createPost(title, content, category);
    const result = {
        title: newPost.title.rendered,
        content: newPost.content.rendered,
        status: newPost.status,
        categories: category ? [category] : []
    };

    const id = await storeWithApi("posts", result);
    if (id) {
        newPost.id = id;
        posts.value.push(newPost);
        return newPost;
    }
    return false;
}
// %%%%%%%%%%%%%%% END - CHECK AND CREATE POST %%%%%%%%%%%%%%%




// %%%%%%%%%%%%%%% PROCCESS AND UPDATE POST %%%%%%%%%%%%%%%
/**
 * @param {number} id
 * @param {string} title
 * @param {string} content
 */

export async function processAndUpdatePost(id, title, content) {
    let post = posts.value.find(poste => poste.id === id);
    if (!post) return false;
    post = updatePost(title, content, post);
    const result = {
        title: post.title.rendered,
        content: post.content.rendered,
        status: post.status
    };
    const final_result = await updateWithApi("posts/", id, result);
    return final_result ? post : false;
}

// %%%%%%%%%%%%%%% END - PROCCESS AND UPDATE POST %%%%%%%%%%%%%%%




// %%%%%%%%%%%%%%%%%% PROCESS AND DELETE POST %%%%%%%%%%%%%%%
/**
 * @param {number} id
 */

export async function processAndDeletePost(id) {
    const final_result = await deleteWithApi("posts/", id);
    if (final_result) {
        posts.value = posts.value.filter(poste => poste.id !== id);
    }
    return final_result;
}
// %%%%%%%%%%%%%%%%%% END - PROCESS AND DELETE POST %%%%%%%%%%%%%%%




// %%%%%%%%%%%%%%%%%% DELETE ALL POSTS %%%%%%%%%%%%%%%

export async function DeleteAllPosts() {
    for (const post of posts.value) {
        await deleteWithApi("posts/", post.id);
    }
    posts.value = [];
    return true;
}

// %%%%%%%%%%%%%%%%%% END - DELETE ALL POSTS %%%%%%%%%%%%%%%


// %%%%%%%%%%%%%%% GET ALL POSTS FROM A CATEGORY %%%%%%%%%%%%%%%
async function getAllPostsByCategory(category_id) {
    const data = await fetchAllFromApi(`posts?categories=${category_id}`);
    if (data) {
        posts.value = data;
    };
    console.log(posts.value);
    return posts.value;
}
// %%%%%%%%%%%%%%% END - GET ALL POSTS FROM A CATEGORY %%%%%%%%%%%%%%%




// %%%%%%%%%%%%%%%%%% DELETE ALL POSTS FROM A CATEGORY %%%%%%%%%%%%%%%

async function DeleteAllPostsByCategory(category_id) {

    const categoryPosts = posts.value.filter(post => !(post.categories && post.categories.includes(category_id)));
    for (let post of categoryPosts) {
        await deleteWithApi("posts/", post.id);
    }
    posts.value = posts.value.filter(post => !(post.categories && post.categories.includes(category_id)));
    return true;
}

// %%%%%%%%%%%%%%%%%% END - DELETE ALL POSTS FROM A CATEGORY%%%%%%%%%%%%%%%





export function usePost() {
    return {
        posts,
        isAnimActive,
        isFormAnimActive,
        getPost,
        getAllPosts,
        processAndCreatePost,
        processAndUpdatePost,
        processAndDeletePost,
        DeleteAllPosts,
        getAllPostsByCategory,
        DeleteAllPostsByCategory
    }
}
