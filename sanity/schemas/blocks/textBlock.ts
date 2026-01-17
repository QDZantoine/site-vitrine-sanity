import { defineField, defineType } from "sanity";

export const textBlock = defineType({
  name: "textBlock",
  title: "Bloc de texte",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Titre",
      type: "string",
    }),
    defineField({
      name: "content",
      title: "Contenu",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Titre 2", value: "h2" },
            { title: "Titre 3", value: "h3" },
            { title: "Titre 4", value: "h4" },
            { title: "Citation", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Gras", value: "strong" },
              { title: "Italique", value: "em" },
              { title: "Souligné", value: "underline" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Lien",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                  },
                  {
                    name: "blank",
                    type: "boolean",
                    title: "Ouvrir dans un nouvel onglet",
                    initialValue: false,
                  },
                ],
              },
            ],
          },
        },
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
      initialValue: "left",
    }),
  ],
  preview: {
    select: {
      title: "heading",
    },
    prepare({ title }) {
      return {
        title: title || "Bloc de texte",
        subtitle: "Section texte",
      };
    },
  },
});
