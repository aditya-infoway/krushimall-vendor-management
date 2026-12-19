import { NavigationTree } from "@/@types/navigation";

export const master: NavigationTree = {
  id: "master",
  type: "root",
  title: "Master Data",
  icon: "master",
  path: "/master",
  childs: [
    // ───────── Product ─────────
    {
      id: "product-label",
      type: "title",
      title: "Product",
    },
    {
      id: "category",
      type: "item",
      title: "Category",
      path: "/master/category",
    },
    {
      id: "subcategory",
      type: "item",
      title: "Sub Category",
      path: "/master/subcategory",
    },
    {
      id: "sub-subcategory",
      type: "item",
      title: "Sub-Subcategory",
      path: "/master/sub-subcategory",
    },
    {
      id: "brand",
      type: "item",
      title: "Brand",
      path: "/master/brand",
    },

    // ───────── Tractor ─────────
    { id: "divider-tractor", type: "divider" },
    {
      id: "tractor-label",
      type: "title",
      title: "Tractor",
    },
    {
      id: "tractorcategory",
      type: "item",
      title: "Category",
      path: "/master/tractor/category",
    },
    {
      id: "tractorbrand",
      type: "item",
      title: "Brand",
      path: "/master/tractor/brand",
    },
    {
      id: "tractormodel",
      type: "item",
      title: "Model",
      path: "/master/tractor/model",
    },
    {
      id: "tractoryear",
      type: "item",
      title: "Year",
      path: "/master/tractor/modelyear",
    },
    {
      id: "tractorcolour",
      type: "item",
      title: "Colour",
      path: "/master/tractor/colour",
    },

    // ───────── Variant ─────────
    { id: "divider-variant", type: "divider" },
    {
      id: "variant-label",
      type: "title",
      title: "Variant",
    },
    {
      id: "createvariant",
      type: "item",
      title: "Create Variant",
      path: "/master/variant/create",
    },
    {
      id: "websitevariant",
      type: "item",
      title: "Website Variant",
      path: "/master/variant/website",
    },
    {
      id: "showroomvariant",
      type: "item",
      title: "Showroom Variant",
      path: "/master/variant/showroom",
    },

    // ───────── Implement ─────────
    { id: "divider-implement", type: "divider" },
    {
      id: "implement-label",
      type: "title",
      title: "Implement",
    },
    {
      id: "implementcategory",
      type: "item",
      title: "Category",
      path: "/master/implement-master/implementcategory",
    },
    {
      id: "implementbrand",
      type: "item",
      title: "Brand",
      path: "/master/implement-master/implementbrand",
    },
    {
      id: "implementmodel",
      type: "item",
      title: "Model",
      path: "/master/implement-master/implementmodel",
    },
    {
      id: "implementbasevariant",
      type: "item",
      title: "Variant",
      path: "/master/implement-master/variant",
    },
    {
      id: "implementvariant",
      type: "item",
      title: "Implement Variant",
      path: "/master/implement-master/implementvariant",
    },
    {
      id: "implementcolour",
      type: "item",
      title: "Colour",
      path: "/master/implement-master/implementcolour",
    },
    {
      id: "createimplement",
      type: "item",
      title: "Create Implement",
      path: "/master/implement-master/createimplement",
    },
    {
      id: "implementwebsitevariantlist",
      type: "item",
      title: "Implement Website Variant",
      path: "/master/implement-master/implementwebsitevariantList",
    },
  ],
};