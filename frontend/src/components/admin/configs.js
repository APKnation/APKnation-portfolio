// Field definitions shared by the admin dashboard managers.
// Types: text | textarea | number | checkbox | select | list | json | image | rows
import { EDUCATION_TYPES } from '@/utils/education'

export const resourceConfigs = {
  projects: {
    title: 'Projects',
    singular: 'project',
    endpoint: 'projects',
    empty: 'No projects yet. Add your first one.',
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
      {
        key: 'image',
        label: 'Cover image',
        type: 'image',
        hint: 'PNG, JPG or WebP. Leave empty to keep the current image.',
      },
      {
        key: 'technologies',
        label: 'Technologies',
        type: 'list',
        hint: 'Comma separated, e.g. Vue, Django, PostgreSQL',
      },
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        options: ['web', 'mobile', 'design'],
      },
      { key: 'demo_url', label: 'Demo URL', type: 'text' },
      { key: 'github_url', label: 'GitHub URL', type: 'text' },
      { key: 'featured', label: 'Featured on home page', type: 'checkbox' },
      { key: 'sort_order', label: 'Sort order', type: 'number' },
    ],
    columns: [
      { key: 'image', label: '', type: 'image' },
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'featured', label: 'Featured', type: 'bool' },
      { key: 'sort_order', label: 'Order' },
    ],
  },

  skills: {
    title: 'Skills',
    singular: 'skill',
    endpoint: 'skills',
    empty: 'No skills yet. Add your first one.',
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      {
        key: 'summary',
        label: 'Short summary',
        type: 'text',
        hint: 'Shown on the skill card.',
      },
      { key: 'description', label: 'Full description', type: 'textarea' },
      { key: 'level', label: 'Proficiency (0-100)', type: 'number' },
      { key: 'color', label: 'Color theme', type: 'text', hint: 'e.g. blue, green, purple' },
      {
        key: 'image',
        label: 'Skill logo / icon',
        type: 'image',
        hint: 'PNG, JPG or WebP. Leave empty to keep the current image.',
      },
      { key: 'sort_order', label: 'Sort order', type: 'number' },
      {
        key: 'topics',
        label: 'Sub-topics',
        type: 'rows',
        hint: 'Break this skill down into topics and their proficiency.',
        columns: [
          { key: 'name', label: 'Topic name', type: 'text' },
          { key: 'percent', label: 'Percent', type: 'number' },
          { key: 'sort_order', label: 'Order', type: 'number' },
        ],
      },
    ],
    columns: [
      { key: 'image', label: '', type: 'image' },
      { key: 'name', label: 'Skill' },
      { key: 'level', label: 'Level' },
      { key: 'sort_order', label: 'Order' },
    ],
  },

  experience: {
    title: 'Experience',
    singular: 'experience entry',
    endpoint: 'experience',
    empty: 'No experience entries yet.',
    fields: [
      { key: 'position', label: 'Position', type: 'text', required: true },
      { key: 'company', label: 'Company', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'duration', label: 'Duration', type: 'text', hint: 'e.g. Jan 2024 - Present' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'technologies', label: 'Technologies', type: 'list', hint: 'Comma separated' },
      { key: 'achievements', label: 'Achievements', type: 'list', hint: 'Comma separated' },
      { key: 'sort_order', label: 'Sort order', type: 'number' },
    ],
    columns: [
      { key: 'position', label: 'Position' },
      { key: 'company', label: 'Company' },
      { key: 'duration', label: 'Duration' },
      { key: 'sort_order', label: 'Order' },
    ],
  },

  education: {
    title: 'Education',
    singular: 'education entry',
    endpoint: 'education',
    empty: 'No education entries yet.',
    fields: [
      {
        key: 'education_type',
        label: 'Education type',
        type: 'select',
        options: EDUCATION_TYPES,
        required: true,
      },
      {
        key: 'degree',
        label: 'Qualification / field of study',
        type: 'text',
        required: true,
      },
      { key: 'school', label: 'School', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'duration', label: 'Duration', type: 'text' },
      { key: 'status', label: 'Status', type: 'text', hint: 'e.g. Graduated, In progress' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'coursework', label: 'Coursework', type: 'list', hint: 'Comma separated' },
      { key: 'sort_order', label: 'Sort order', type: 'number' },
    ],
    columns: [
      { key: 'education_type', label: 'Type' },
      { key: 'degree', label: 'Qualification' },
      { key: 'school', label: 'School' },
      { key: 'duration', label: 'Duration' },
      { key: 'sort_order', label: 'Order' },
    ],
  },

  topics: {
    title: 'Skill Topics',
    singular: 'topic',
    endpoint: 'topics',
    empty: 'No topic entries yet. You can also manage these inside each skill.',
    fields: [
      {
        key: 'skill',
        label: 'Skill',
        type: 'select',
        optionsResource: 'skills',
        optionLabel: 'name',
        optionValue: 'id',
        required: true,
      },
      { key: 'name', label: 'Topic name', type: 'text', required: true },
      { key: 'percent', label: 'Percent (0-100)', type: 'number' },
      { key: 'sort_order', label: 'Sort order', type: 'number' },
    ],
    columns: [
      { key: 'skill_name', label: 'Skill' },
      { key: 'name', label: 'Topic' },
      { key: 'percent', label: 'Percent' },
      { key: 'sort_order', label: 'Order' },
    ],
  },
}

export const profileSections = [
  {
    title: 'Identity & Hero',
    description: 'The headline shown on the home page.',
    fields: [
      { key: 'name', label: 'Your name', type: 'text' },
      { key: 'title', label: 'Job title', type: 'text' },
      { key: 'hero_intro', label: 'Hero introduction', type: 'textarea' },
      { key: 'years_experience', label: 'Years of experience', type: 'text' },
      { key: 'projects_count', label: 'Projects count', type: 'text' },
      { key: 'skills_count', label: 'Skills count', type: 'text' },
    ],
  },
  {
    title: 'About',
    description: 'The paragraphs and summary on your About page.',
    fields: [
      { key: 'about_bio_1', label: 'Biography paragraph 1', type: 'textarea' },
      { key: 'about_bio_2', label: 'Biography paragraph 2', type: 'textarea' },
      { key: 'about_bio_3', label: 'Biography paragraph 3', type: 'textarea' },
      { key: 'about_summary', label: 'Short summary', type: 'textarea' },
    ],
  },
  {
    title: 'Contact & Social Links',
    description: 'Shown on the Contact page and in the navigation.',
    fields: [
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'github_url', label: 'GitHub URL', type: 'text' },
      { key: 'instagram_url', label: 'Instagram URL', type: 'text' },
      { key: 'whatsapp_url', label: 'WhatsApp URL', type: 'text' },
      { key: 'resume_url', label: 'Resume URL', type: 'text' },
      { key: 'contact_message', label: 'Contact message', type: 'textarea' },
    ],
  },
  {
    title: 'Extra Content (JSON)',
    description: 'Advanced sections. Edit these as JSON using the documented structure.',
    fields: [
      {
        key: 'core_values_tags',
        label: 'Core value tags',
        type: 'json',
        hint: 'Array of strings, e.g. ["Hard work", "Teamwork"]',
      },
      {
        key: 'core_values',
        label: 'Core values & philosophy',
        type: 'json',
        hint: 'Array of { "title": "...", "description": "..." }',
      },
      {
        key: 'dev_approaches',
        label: 'Development approaches',
        type: 'json',
        hint: 'Array of { "title": "...", "description": "...", "color": "blue" }',
      },
      {
        key: 'skill_categories',
        label: 'Skill categories',
        type: 'json',
        hint: 'Array of { "title": "...", "subtitle": "...", "theme": "...", "items": [{ "name": "...", "percent": 80 }] }',
      },
    ],
  },
]
