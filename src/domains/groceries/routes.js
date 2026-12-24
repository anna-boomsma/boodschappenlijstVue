import Create from "./pages/Create.vue";
import Edit from "./pages/Edit.vue";
import Overview from "./pages/Overview.vue";

export const routes = [
  { path: "/grocery/edit/:id", name: "groceries.edit", component: Edit },
  { path: "/grocery/create", name: "groceries.create", component: Create },
  { path: "/grocery", name: "groceries.overview", component: Overview },
];
