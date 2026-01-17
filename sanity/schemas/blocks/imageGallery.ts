import { defineField, defineType } from "sanity";

export const imageGallery = defineType({
  name: "imageGallery",
  title: "Galerie d'images",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Titre",
      type: "string",
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Texte alternatif",
            },
            {
              name: "caption",
              type: "string",
              title: "Légende",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "layout",
      title: "Disposition",
      type: "string",
      options: {
        list: [
          { title: "Grille", value: "grid" },
          { title: "Masonry", value: "masonry" },
          { title: "Carousel", value: "carousel" },
        ],
      },
      initialValue: "grid",
    }),
    defineField({
      name: "columns",
      title: "Nombre de colonnes",
      type: "number",
      options: {
        list: [2, 3, 4],
      },
      initialValue: 3,
      hidden: ({ parent }) => parent?.layout === "carousel",
    }),
  ],
  preview: {
    select: {
      title: "heading",
      images: "images",
    },
    prepare({ title, images }) {
      return {
        title: title || "Galerie d'images",
        subtitle: `${images?.length || 0} images`,
        media: images?.[0],
      };
    },
  },
});
