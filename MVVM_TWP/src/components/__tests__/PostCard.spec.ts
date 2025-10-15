// @vitest-environment happy-dom

import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import PostCard from "../cards/PostCard.vue";

const post = {
  id: 1,
  title: { rendered: "Test title" },
  content: { rendered: "<p>Test content</p>" },
};

describe("PostCard", () => {
/*
  beforeEach(() => {
      // Creates a fresh Pinia instance and makes it active
      const pinia = createPinia();
      setActivePinia(pinia);
    }); */

  it("shows the post title", () => {
    const wrapper = mount(PostCard, { props: { post } });
    expect(wrapper.text()).toContain("Test title");
  });

  it("emits edit when edit button is clicked", async () => {
    const wrapper = mount(PostCard, { props: { post } });
    await wrapper.find('button[title="Edit"]').trigger("click");
    expect(wrapper.emitted("edit")[0]).toEqual([1]);
  });

  it("emits delete when delete button is clicked", async () => {
    const wrapper = mount(PostCard, { props: { post } });
    await wrapper.find('button[title="Delete"]').trigger("click");
    expect(wrapper.emitted("delete")[0]).toEqual([1]);
  });
});
