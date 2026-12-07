import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { readPosterCrop } from '../utilities/posterCrop'
import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

const imageUploadField = '/components/Admin/ClipboardImageUpload#ImageUploadField'
const posterCropField = '/components/Admin/PosterCropField#PosterCropField'

function validateCrop(value: unknown) {
  return value == null || readPosterCrop(value) !== null || 'Choose a valid crop.'
}

function validateWebLink(value?: string | null) {
  if (!value) return true
  return (
    (/^https?:\/\/[^\s]+$/i.test(value) && URL.canParse(value)) || 'Enter an HTTP or HTTPS link.'
  )
}

export const Events: CollectionConfig<'events'> = {
  slug: 'events',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    description: 'Publish upcoming events and keep a record of past ones.',
    defaultColumns: ['title', 'date', 'location'],
    hideAPIURL: true,
  },
  defaultSort: '-date',
  fields: [
    { name: 'title', type: 'text', label: 'Event name', required: true },
    {
      name: 'date',
      type: 'date',
      label: 'Date and time',
      index: true,
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
        description: 'Leave blank if the date is unknown. Future events appear on the homepage.',
      },
    },
    { name: 'location', type: 'text' },
    {
      name: 'description',
      type: 'textarea',
      label: 'Short description',
      admin: { description: 'This text appears on the event card.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Event poster',
      admin: {
        description: 'Upload, drop, or paste the full poster.',
        components: { Field: imageUploadField },
      },
    },
    {
      type: 'collapsible',
      label: 'Landscape image (optional)',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'landscapeImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Separate landscape image',
          admin: {
            description: 'Use a different image for the homepage feature.',
            components: { Field: imageUploadField },
          },
        },
        {
          name: 'landscapeCrop',
          type: 'json',
          validate: validateCrop,
          admin: {
            components: {
              Field: {
                path: posterCropField,
                clientProps: { imageField: 'landscapeImage' },
              },
            },
          },
        },
        {
          name: 'posterCrop',
          type: 'json',
          validate: validateCrop,
          admin: { components: { Field: posterCropField } },
        },
        {
          name: 'detailImageDisplay',
          type: 'select',
          label: 'Image on the event page',
          defaultValue: 'full',
          options: [
            { label: 'Full poster', value: 'full' },
            { label: 'Landscape image', value: 'landscape' },
            { label: 'No image', value: 'none' },
          ],
        },
      ],
    },
    {
      name: 'link',
      type: 'text',
      label: 'Registration link',
      validate: validateWebLink,
    },
    {
      type: 'collapsible',
      label: 'Optional event page',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'showDetails',
          type: 'checkbox',
          label: 'Give this event its own page',
          defaultValue: false,
          admin: {
            description:
              'When enabled, visitors can click the event card to see the content below.',
          },
        },
        { name: 'details', type: 'richText', label: 'Full description' },
        {
          name: 'gallery',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          label: 'Event photos',
          admin: { components: { Field: imageUploadField } },
        },
        {
          name: 'links',
          type: 'array',
          label: 'Event links',
          labels: { singular: 'Link', plural: 'Links' },
          fields: [
            { name: 'label', type: 'text', required: true },
            {
              name: 'url',
              type: 'text',
              required: true,
              validate: (value?: string | null) =>
                value ? validateWebLink(value) : 'Enter an HTTP or HTTPS link.',
            },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Repeating and archived events',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'repeats',
          label: 'Repeats',
          type: 'select',
          defaultValue: 'once',
          options: [
            { label: 'One-time event', value: 'once' },
            { label: 'Every week', value: 'weekly' },
          ],
        },
        {
          name: 'schedule',
          type: 'text',
          label: 'Weekly schedule (for repeating events)',
          admin: {
            placeholder: 'Every Wednesday, noon to 1 p.m.',
          },
        },
        {
          name: 'archived',
          type: 'checkbox',
          label: 'Move to past events',
          defaultValue: false,
          admin: { description: 'Use for undated past events or weekly events that have ended.' },
        },
      ],
    },
    slugField({
      overrides: (field) => ({ ...field, admin: { hidden: true } }),
    }),
  ],
}
