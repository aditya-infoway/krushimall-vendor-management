import { dashboards } from "./segments/dashboards";
import { vendor } from "./segments/vendor";
import { master } from "./segments/master";
// import { productmaster } from "./segments/productmaster";
import { logout } from "./segments/logout";
import { web } from "./segments/web";
import { request } from "./segments/request";
export const navigation = [
  dashboards,
  vendor,
  master,
  request,
  web,
  logout,

  // productmaster
];
