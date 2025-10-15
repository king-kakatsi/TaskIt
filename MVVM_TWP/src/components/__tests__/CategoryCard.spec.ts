// @vitest-environment happy-dom

import { mount } from "@vue/test-utils";
import { describe, it, expect, beforeEach } from "vitest";
import CategoryCard from "../cards/CategoryCard.vue";
import { createPinia, setActivePinia } from "pinia";



const category = {
  id: 1,
  name: "Test Category",
  description: "Some description here",
};



describe("CategoryCard", () => {


  beforeEach(() => {
    // Creates a fresh Pinia instance and makes it active
    const pinia = createPinia();
    setActivePinia(pinia);
  });


  it("renders the category name", () => {
    const wrapper = mount(CategoryCard, {
      props: { category, color: "bg-gray-800" },
    });
    expect(wrapper.text()).toContain("Test Category");
  });




  it("emits edit when edit icon is clicked", async () => {
    const wrapper = mount(CategoryCard, {
      props: { category, color: "bg-gray-800" },
    });

    const editIcon = wrapper.find('img[alt="edit category"]');
    await editIcon.trigger("click");

    expect(wrapper.emitted("edit")).toBeTruthy();
    expect(wrapper.emitted("edit")[0]).toEqual([category]);
  });

});
