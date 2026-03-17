import routes from "~/configs";
import HeaderOnly from "~/Layouts/HeaderOnly";
import About from "~/page/About/About";
import Home from "~/page/Home";


export const publicRouters = [
  {
    component: Home,
    path: routes.home,
    layout: HeaderOnly,
  },
  {
    component: About,
    path: routes.about,
    layout: HeaderOnly,
  },
];