import { createRouter, createWebHistory } from "vue-router";
import LayoutView from "@/presentation/views/LayoutView.vue";
import GalleryView from "@/presentation/views/GalleryView.vue";
import UploadView from "@/presentation/views/UploadView.vue";
import DetailView from "@/presentation/views/DetailView.vue";
import NotFound from "@/presentation/views/NotFound.vue";

const routes = [
  {
    path: "/",
    component: LayoutView,
    children: [
      {
        path: "",
        redirect: "/gallery",
      },
      {
        path: "gallery",
        name: "gallery",
        component: GalleryView,
      },
      {
        path: "upload",
        name: "upload",
        component: UploadView,
      },
      {
        path: "photo/:id",
        name: "detail",
        component: DetailView,
        props: true,
      },
      {
        path: "/:pathMatch(.*)*",
        name: "NotFound",
        component: NotFound,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
