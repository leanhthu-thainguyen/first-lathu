import routes from "~/configs";
import HeaderOnly from "~/Layouts/HeaderOnly";
import Home from "~/page/Home";


export const publicRouters = [
  {
    component: Home,
    path: routes.home,
    layout: HeaderOnly,
  }
];