import { defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Titre principal",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subheading",
      title: "Sous-titre",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "image",
      title: "Image de fond",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "cta",
      title: "Bouton d'action",
      type: "object",
      fields: [
        defineField({
          name: "label",
          title: "Texte",
          type: "string",
        }),
        defineField({
          name: "href",
          title: "Lien",
          type: "string",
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
            ],
          },
          initialValue: "default",
        }),
      ],
    }),
    defineField({
      name: "alignment",
      title: "Alignement",
      type: "string",
      options: {
        list: [
          { title: "Gauche", value: "left" },
          { title: "Centre", value: "center" },
          { title: "Droite", value: "right" },
        ],
      },
      initialValue: "center",
    }),
  ],
  preview: {
    select: {
      title: "heading",
      media: "image",
    },
    prepare({ title, media }) {
      return {
        title: title || "Hero",
        subtitle: "Section Hero",
        media,
      };
    },
  },
});
