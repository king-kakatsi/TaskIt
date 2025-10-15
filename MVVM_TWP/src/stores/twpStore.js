import { defineStore } from 'pinia'

import { usePost } from '@/viewmodels/postViewModel'

import { useComment } from '@/viewmodels/commentViewmodel';
import { ref } from 'vue';








export const useTwpStore = defineStore('twp', () => {

  const isCommentFormClosed = ref(true);


  return {
      categories,
      isAnimActive,

      refreshFromApi,
      searchcategory,
      getcategory,
      getAllCategories,
      processAndCreatecategory,
      processAndUpdatecategory,
      processAndDeletecategory,
      DeleteAllcategories,
      isExists,




      // _____ POSTS
      // states
      posts,
      // actions

      getPost,
      getAllPosts,
      processAndCreatePost,
      processAndUpdatePost,
      processAndDeletePost,
      DeleteAllPosts,
      getAllPostsByCategory,
      DeleteAllPostsByCategory,


      // _____ COMMENTS
      // states
      comments,
      isCommentFormClosed,

      //actions
      refreshCommentsFromApi,
      refreshFromLocal,
      getAllComments,
      processAndCreateComment,
      processAndUpdateComment,
      processAndDeleteComment,
      deleteAllComments,
      getPostComments,
      getCommentReplies,
      deletePostComments

  }
  // , {persist: {
  //   paths: ['catgories', 'posts']
  // }}
});




import { usecategory } from '../viewmodels/categoryViewModel';


const {
    categories,
    isAnimActive,

    refreshFromApi,
    searchcategory,
    getcategory,
    getAllCategories,
    processAndCreatecategory,
    processAndUpdatecategory,
    processAndDeletecategory,
    DeleteAllcategories,
    isExists
} = usecategory();



const {
    posts,
    getPost,
    getAllPosts,
    processAndCreatePost,
    processAndUpdatePost,
    processAndDeletePost,
    DeleteAllPosts,
    getAllPostsByCategory,
    DeleteAllPostsByCategory,
} = usePost();


const {

    comments,
    refreshCommentsFromApi,
    refreshFromLocal,
    getAllComments,
    processAndCreateComment,
    processAndUpdateComment,
    processAndDeleteComment,
    deleteAllComments,
    getPostComments,
    getCommentReplies,
    deletePostComments
} = useComment();
