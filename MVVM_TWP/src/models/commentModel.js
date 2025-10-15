


/**
 * **Creates and return a comment object**
 * @param {string} content
 * @param {int} post the id of the parent post
 * @param {int} parent the id of the parent comment
 * @returns a comment object
 */
export function createComment(content, post, parent){
  // const date = new Date();

  return {
    content,
    post,
    parent: parent
  }
}





/**
 * **Changes the content of a comment**
 * @param {string} content
 * @param {object} thisComment
 * @returns the updated comment object
 */
export function updateComment(content, thisComment){

  thisComment.content = content ?? thisComment.content;
  return thisComment;
}

