import { NavigationTree } from "@/@types/navigation";

export const web: NavigationTree = {
  id: "web",
  type: "root",
  title: "Web",
    path: "/web",
   icon: "web", // apne icons.ts ka koi icon rakh sakte ho
  childs: [
    {
      id: "contact-messages",
      type: "item",
      title: "Contact Messages",
      path: "/web/contact-messages",
    },
    {
      id: "reviews",
      type: "item",
      title: "Reviews",
      path: "/web/reviews",
    },
  ],
};