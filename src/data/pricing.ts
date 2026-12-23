export type ProjectType = 'static' | 'ecommerce' | 'webapp';

export const PROJECT_TYPES: Record<ProjectType, { label: string; base: number; perPage: number }> = {
  static: { label: 'Business website', base: 25000, perPage: 1500 },
  ecommerce: { label: 'Online shop', base: 50000, perPage: 2500 },
  webapp: { label: 'ERP or web app', base: 80000, perPage: 3000 }
};

export const MAX_PAGES = 50;

export const estimate = (type: ProjectType, pages: number) =>
  PROJECT_TYPES[type].base + pages * PROJECT_TYPES[type].perPage;

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const isProjectType = (v: string | null): v is ProjectType => !!v && v in PROJECT_TYPES;
