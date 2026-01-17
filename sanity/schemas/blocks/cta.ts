import { defineField, defineType } from "sanity";

export const cta = defineType({
  name: "cta",
  title: "Call to Action",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Titre",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "text",
      title: "Texte",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "buttons",
      title: "Boutons",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Texte",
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
              name: "variant",
              title: "Style",
              type: "string",
              options: {
                list: [
                  { title: "Principal", value: "default" },
                  { title: "Secondaire", value: "secondary" },
                  { title: "Outline", value: "outline" },
                  { title: "Ghost", value: "ghost" },
                ],
              },
              initialValue: "default",
            }),
          ],
          preview: {
            select: {
              title: "label",
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(2),
    }),
    defineField({
      name: "backgroundColor",
      title: "Couleur de fond",
      type: "string",
      options: {
        list: [
          { title: "Défaut", value: "default" },
          { title: "Primaire", value: "primary" },
          { title: "Secondaire", value: "secondary" },
          { title: "Accent", value: "accent" },
        ],
      },
      initialValue: "default",
    }),
  ],
  preview: {
    select: {
      title: "heading",
    },
    prepare({ title }) {
      return {
        title: title || "Call to Action",
        subtitle: "Section CTA",
      };
    },
  },
});
