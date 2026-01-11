import { defineStore } from "pinia";
import { ref } from "vue";

export const useSidebarStore = defineStore("sidebar", () => {
  const isExpanded = ref(true);

  const toggle = () => {
    isExpanded.value = !isExpanded.value;
  };

  const expand = () => {
    isExpanded.value = true;
  };

  const collapse = () => {
    isExpanded.value = false;
  };

  return {
    isExpanded,
    toggle,
    expand,
    collapse,
  };
});