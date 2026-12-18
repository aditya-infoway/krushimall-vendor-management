import { NavigationTree } from "@/@types/navigation";

export const master: NavigationTree = {
  id: "master",
  type: "root",
  title: "Master Data",
  icon: "master",
  path: "/master",
  childs: [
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

    // {
    //   id: "year",
    //   type: "item",
    //   title: "Year",
    //   path: "/master/year",

    // },
    //  {
    //   id: "color",
    //   type: "item",
    //   title: "Colour",
    //   path: "/master/color",

    // },

    {
      id: "tractor",
      type: "collapse",
      title: "Tractor",
      path: "/master/tractor",
      icon: "tractor",
      childs: [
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
          id: "tractoryear",
          type: "item",
          title: "Colour",
          path: "/master/tractor/colour",
        },
      ],
    },

    // Dropdown
    {
      id: "variant",
      type: "collapse",
      title: "Variant",
      path: "/master/variant",
      icon: "variant",
      childs: [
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
      ],
    },

    {
      id: "implement",
      type: "collapse",
      title: "Implement",
      path: "/master/implement-master",
      icon: "variant",
      childs: [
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
          id: "variant",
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
          id: "implementwebsitevariantList",
          type: "item",
          title: "Implement Website Variant",
          path: "/master/implement-master/implementwebsitevariantList",
        },
      ],
    },
  ],
};
