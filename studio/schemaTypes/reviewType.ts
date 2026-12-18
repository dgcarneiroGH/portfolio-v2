import { defineField, defineType } from 'sanity'

// Reseñas de la web. Las que llegan por el formulario se crean como borrador
// (Netlify function "reviews" del portfolio): revisar y pulsar Publish.
// El dataset es público: no añadir aquí datos personales como el email.
export const reviewType = defineType({
  name: 'review',
  title: 'Reseña',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      initialValue: 'Anónimo',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'createdAt',
      title: 'Fecha de creación',
      type: 'date',
      initialValue: () => new Date().toLocaleDateString('sv-SE'),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'message',
      title: 'Reseña',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Valoración',
      type: 'number',
      options: {
        list: [1, 2, 3, 4, 5].map((value) => ({title: '⭐'.repeat(value), value})),
      },
      validation: (rule) => rule.required().integer().min(1).max(5),
    }),
    defineField({
      name: 'projectDescription',
      title: 'Descripción del proyecto',
      description: 'Descripción breve. Se muestra en la web como subtexto bajo el nombre.',
      type: 'string',
    }),
  ],
  orderings: [
    {
      title: 'Más recientes',
      name: 'createdAtDesc',
      by: [{field: 'createdAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'name', subtitle: 'message'},
  },
})
