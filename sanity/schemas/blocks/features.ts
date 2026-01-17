import { defineField, defineType } from "sanity";

export const features = defineType({
  name: "features",
  title: "Fonctionnalités",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Titre de section",
      type: "string",
    }),
    defineField({
      name: "subheading",
      title: "Sous-titre",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "items",
      title: "Fonctionnalités",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Titre",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "icon",
              title: "Icône",
              type: "string",
              description: "Nom de l'icône Lucide (ex: 'star', 'heart', 'check')",
            }),
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
            }),
          ],
          preview: {
            select: {
              title: "title",
              media: "image",
            },
          },
        },
      ],
    }),
    defineField({
      name: "columns",
      title: "Nombre de colonnes",
      type: "number",
      options: {
        list: [2, 3, 4],
      },
      initialValue: 3,
    }),
  ],
  preview: {
    select: {
      title: "heading",
      items: "items",
    },
    prepare({ title, items }) {
      return {
        title: title || "Fonctionnalités",
        subtitle: `${items?.length || 0} éléments`,
      };
    },
  },
});
