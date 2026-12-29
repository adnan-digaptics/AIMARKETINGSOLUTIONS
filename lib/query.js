const keys = ['q', 'kind', 'category', 'industry', 'pricing', 'sort', 'view', 'page'];
export const readQuery = (sp) => Object.fromEntries(keys.filter((k) => typeof sp[k] === 'string').map((k) => [k, sp[k].slice(0, 120)]));
