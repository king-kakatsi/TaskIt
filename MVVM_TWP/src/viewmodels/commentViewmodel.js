// import { validateText } from "@/helpers/validationHelper";
import { exists } from "@/helpers/listHelper";
import { validateNumber } from "@/helpers/validationHelper";
import { createComment, updateComment } from "@/models/commentModel";
import { deleteWithApi, storeWithApi, updateWithApi } from "@/services/apiService";
import { fetchAllFromApi } from "@/services/apiService";
import { fetchFromLocalStorage, saveInLocalStorage } from "@/services/LocalStorageService";
import { ref } from "vue";




/**
 *
 * @returns all necessary methods and variables
 */
export function useComment() {
  return {
    comments,
    refreshCommentsFromApi,
    refreshFromLocal,
    getAllComments,
    processAndCreateComment,
    processAndUpdateComment,
    processAndDeleteComment,
    deleteCommentReplies,
    deleteAllComments,
    getPostComments,
    getCommentReplies,
    deletePostComments
  }
}





/**
 * **the comment list ref**
 */
const comments = ref([]);

/**
 * At false first time the page loads.
 * Once the data is loaded from server, it turns to true.
 */
// let hasFirstFetch = false;

const localCommentsKey = "twp_comments";
const commentEndPoint = "comments/";





/**
 *
 * @returns data as an array or false in case of failure
 */
async function refreshCommentsFromApi(){

  try{

    const result = await fetchAllFromApi(commentEndPoint);
    if (result !== false){

      // console.log('Just fetched', result);
      comments.value = result;
      saveInLocalStorage(localCommentsKey, comments.value);
    }
    return result;

  } catch (ex){

    console.log(ex);
    return false;
  }
}





/**
 * **Gets data from local storage.**
 * @returns Array or false
 */
async function refreshFromLocal(){

  let result;
  try{

    result = fetchFromLocalStorage(localCommentsKey);
    if (result !== false){
      comments.value = result;
    }
    return result;

  } catch (ex){

    console.log(ex);
    return false;
  }
}






/**
 * **Gets all comments of a post.**
 *
 * Fetches data from api only just first load.
 * Then takes them from local storage for fast rendering
 * @returns array / false
 */
async function getPostComments(postId){
  await getAllComments();
  const postComments = [];
  for (let comment of comments.value){
    if (comment.post === postId) postComments.push(comment);
  }
  return postComments;
}






/**
 * **Gets all replies to a comment.**
 *
 * Fetches data from api only just first load.
 * Then takes them from local storage for fast rendering
 * @returns array / false
 */
function getCommentReplies(parentId){
  return comments.value.filter((comment) => comment.parent === parentId);
}






/**
 * **Gets all comments.**
 *
 * Fetches data from api only just first load.
 * Then takes them from local storage for fast rendering
 * @returns array / false
 */
async function getAllComments(){
/*
  let result;
  if (hasFirstFetch) {

    result = fetchFromLocalStorage(localCommentsKey);
    if (result !== false) comments.value = result
  } else {

    result = await refreshCommentsFromApi();
    if (result === false) return result;
    hasFirstFetch = true;
  }

  sortCommentsByDate ();
  return comments;

 */


  let result;
    result = await refreshCommentsFromApi();

    if (result === false){
      result = fetchFromLocalStorage(localCommentsKey);
    if (result !== false) comments.value = result;

    }

      return result;

}





/**
 * **Validates, creates, posts to api and returns result**
 * @param {string} content
 * @param {int} postId
 * @returns boolean
 */
export async function processAndCreateComment(content, postId, parentId = 0){

  try{

    // if (validateText(title)){

      let newComment = createComment(content, postId, parentId);
      const result = await storeWithApi(commentEndPoint, newComment);

      if (result !== false){
        newComment = result;

        comments.value.splice(0, 0, newComment); // insert at index 0
        sortCommentsByDate();
        saveInLocalStorage(localCommentsKey, comments.value);
        return true;
      }

      return false;
    // }

    // isFormAnimActive.value = false;
    // return false;
  } catch (ex){

    console.log(ex);
    return false;
  }
}





/**
 * **Validates and updates using api with put**
 * @param {int} id
 * @param {string} content
 * @returns boolean
 */
async function processAndUpdateComment(id, content = null){

  try{
    if (validateNumber(id)){
      console.log(id, comments.value) // to delete
      const resultArray = exists(id, comments.value);

      if (resultArray !== false){
        let thisComment = resultArray[0];
        let foundAt = resultArray[1];

        thisComment = updateComment(content, thisComment);

        const result = await updateWithApi(commentEndPoint, thisComment.id, thisComment);
        if (result !== false){

          // comments.value[foundAt] = thisComment;
          comments.value.splice(foundAt, 1);
          comments.value.splice(0, 0, thisComment); // insert at index 0
          sortCommentsByDate();
          saveInLocalStorage(localCommentsKey, comments.value);

          return true;
        }

      } else {
        console.log("This item doesn't exists");
      }
      return false;

    } else {
      return false;
    }
  } catch (ex){

    console.log(ex);
    return false;
  }
}





/**
 * **Deletes all comments on server**
 * @param {int} id
 * @returns boolean
 */
async function processAndDeleteComment(id){

  try{
    if (validateNumber(id)){
      const resultArray = exists(id, comments.value);
      if (resultArray !== false){

        let foundAt = resultArray[1];
        const result = await deleteWithApi(commentEndPoint, id);

        if(result !== false){
          comments.value.splice(foundAt, 1);

          saveInLocalStorage(localCommentsKey, comments.value);
          return true;
        }
      } else {
        console.log("This item doesn't exists");
      }
      return false;

    } else {
      return false;
    }
  } catch(ex){

    console.log(ex);
    return false;
  }
}





/**
 * **Loops on the list of a post comments and deletes them.**
 * @returns boolean
 */
async function deletePostComments(postId){

  try{

    for(let comment of comments.value){

      if (comment.post === postId) processAndDeleteComment(comment.id);
    }
    comments.value = [];
    saveInLocalStorage(localCommentsKey, comments.value);
    return true;

  } catch (ex){

    console.log(ex);
    return false;
  }
}





/**
 * **Deletes a comment replies recursively**
 * @returns boolean
 */
async function deleteCommentReplies(id){

  try{

    const result = exists(id, comments.value);
    if (result !== false){

      const children = await getCommentReplies(result[0].parent);
      for(let comment of children){

        if (comment.parent !== 0) deleteCommentReplies(comment.id);
        processAndDeleteComment(comment.id);
      }
      return true;
    }
    return false;

  } catch (ex){

    console.log(ex);
    return false;
  }
}






/**
 * **Loops on the list of comments and deletes them.**
 * @returns boolean
 */
async function deleteAllComments(){

  try{


    for(let comment of comments.value){
      processAndDeleteComment(comment.id);
    }
    comments.value = [];
    saveInLocalStorage(localCommentsKey, comments.value);
    return true;

  } catch (ex){

    console.log(ex);
    return false;
  }
}





/**
 * **Sorts the comment by date in descending order (most recent first)**
 * @returns array / false
 */
function sortCommentsByDate(){

  if (comments.value && comments.value.length > 0){
    comments.value = comments.value.sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    })
    return comments.value;
  }
  return false;
}
