// @vitest-environment happy-dom

import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it } from "vitest";
import CommentCard from "../cards/CommentCard.vue";
import { createPinia, setActivePinia } from "pinia";
import CommentForm from "../forms/CommentForm.vue";



const testComment = {
  id: 2,
  parent: 0,
  post: 4,
  author_name: 'John Doe',
  date: new Date(),
}



describe('CommentCard.vue', () => {

  beforeEach(() => {
    // Creates a fresh Pinia instance and makes it active
    const pinia = createPinia();
    setActivePinia(pinia);
  });


  it('should have default mode at edit',
    async () =>{
      const wrapper = mount(CommentCard, {
        props:{
          comment: testComment
        }
      })


    const testCommentForm = wrapper.findComponent(CommentForm);
    // ___________ EXPECTATION
    expect(testCommentForm.props('mode')).toBe('edit'); // default value
    });

    it('should have the test comment as comment',
    async () =>{
      const wrapper = mount(CommentCard, {
        props:{
          comment: testComment
        }
      })

      const testCommentForm = wrapper.findComponent(CommentForm);
    expect(testCommentForm.props('comment')).toStrictEqual(testComment); // Form receives the comment before any change
    });


    it('should have the test comment as comment',
    async () =>{
      const wrapper = mount(CommentCard, {
        props:{
          comment: testComment
        }
      })

      const testCommentForm = wrapper.findComponent(CommentForm);
    expect(testCommentForm.isVisible()).toBe(true); // or check if it exists
    });

    it('should change mode to reply',
    async () =>{
      const wrapper = mount(CommentCard, {
        props:{
          comment: testComment
        }
      })

      const testCommentForm = wrapper.findComponent(CommentForm);
  // Find reply button and click it
  // console.log(replyButton.html());
    const replyButton = wrapper.findAll('.form_trigger')[2];
    await replyButton.trigger('click');

  //should now be on reply mode
    expect(testCommentForm.props('mode')).toBe('reply');

});

})





