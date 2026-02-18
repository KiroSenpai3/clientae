import { z } from 'zod';

export const api = {
  contact: {
    submit: { method: 'POST', path: '/api/contact' },
    list: { method: 'GET', path: '/api/admin/contacts' },
  },
  solutions: {
    list: { method: 'GET', path: '/api/solutions' },
    create: { method: 'POST', path: '/api/admin/solutions' },
    update: { method: 'PATCH', path: '/api/admin/solutions/:id' },
    delete: { method: 'DELETE', path: '/api/admin/solutions/:id' },
  },
  projects: {
    list: { method: 'GET', path: '/api/projects' },
    create: { method: 'POST', path: '/api/admin/projects' },
    update: { method: 'PATCH', path: '/api/admin/projects/:id' },
    delete: { method: 'DELETE', path: '/api/admin/projects/:id' },
  },
  admin: {
    login: { method: 'POST', path: '/api/admin/login' },
  },
};

export function buildUrl(path, params) {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, String(value));
    });
  }
  return url;
}
