/**
 * **Creates and returns a Post object**
 * @param {string} title
 * @param {string} content
 * @param {number} category
 * @returns
 */

export function createPost(title = '', content = '', category = null) {
    const date = new Date();
    return {
        id: '',
        title: {
            rendered: title
        },
        content: {
            rendered: content
        },
        category,
        status: 'publish',
        date,
        comments: []
    }
}

/**
 * **Updates an existing Post object**
 * @param {string} title
 * @param {string} content
 * @param {*} thisPost
 * @returns
 */

export function updatePost(title, content, thisPost) {
    const date = new Date();
    thisPost.title = title ? {
            rendered: title
        } :
        thisPost.title;
    thisPost.content = content ? {
            rendered: content
        } :
        thisPost.content;
    thisPost.date = date;
    return thisPost;
}