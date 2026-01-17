import { defineField, defineType } from "sanity";

export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      initialValue: "Navigation principale",
    }),
    defineField({
      name: "items",
      title: "Éléments de navigation",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "href",
              title: "Lien",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "isExternal",
              title: "Lien externe",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "children",
              title: "Sous-menu",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({
                      name: "label",
                      title: "Label",
                      type: "string",
                    }),
                    defineField({
                      name: "href",
                      title: "Lien",
                      type: "string",
                    }),
                    defineField({
                      name: "isExternal",
                      title: "Lien externe",
                      type: "boolean",
                      initialValue: false,
                    }),
                  ],
                },
              ],
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "href",
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
  },
});
