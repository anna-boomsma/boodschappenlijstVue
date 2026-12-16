import Create from "./pages/Create.vue";
import Edit from "./pages/Edit.vue";
import Overview from "./pages/Overview.vue";

export const routes = [
  { path: "/grocery/edit/:id", name: "edit-grocery", component: Edit },
  { path: "/grocery/create", name: "create-grocery", component: Create },
  { path: "/grocery/", name: "overview", component: Overview },
];
