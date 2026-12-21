import { NavigationTree } from "@/@types/navigation";

export const request: NavigationTree = {
  id: "request",
  type: "root",
  title: "Request",
  path: "/request",
  icon: "request",
  childs: [
    {
      id: "request",
      type: "item",
      title: "Approve",
      path: "/request/WebsiteVariantRequestsList",
    },
  ],
};
