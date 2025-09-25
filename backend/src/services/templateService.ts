import Handlebars from 'handlebars';
import fs from 'fs';
import path from 'path';
import { JSONPath } from 'jsonpath-plus';

Handlebars.registerHelper('safe', function (text) {
  return new Handlebars.SafeString(text);
});

function classify(value: any, table?: Array<{min:number; max:number; label:string; color?:string}>) {
  if (!table) return null;
  const v = parseFloat(value);
  if (isNaN(v)) return null;
  return table.find(t => v >= t.min && v <= t.max) || null;
}

function formatValue(value: any, format?: string) {
  if (value === undefined || value === null) return 'N/A';
  switch (format) {
    case 'int': return `${parseInt(value, 10)}`;
    case 'float': return `${Number(value).toFixed(2)}`;
    case 'percent': return `${Number(value).toFixed(0)}%`;
    default: return `${value}`;
  }
}

export function resolveSectionsAndRenderHtml(config: any, record: any): string {
  const sections = (config.sections || []).map((section: any) => {
    const fields = (section.fields || []).map((field: any) => {
      const results = JSONPath({ path: field.path, json: record }) as any[];
      const value = Array.isArray(results) ? (results.length > 0 ? results[0] : undefined) : results;
      const formatted = formatValue(value, field.format);
      const cls = classify(value, config.classifications?.[field.classify]);
      return {
        label: field.label,
        raw: value,
        formatted,
        classification: cls
      };
    });
    return { id: section.id, title: section.title, fields };
  });

  const templateFile = path.join(__dirname, '..', 'templates', config.template || 'base.hbs');
  const baseFile = path.join(__dirname, '..', 'templates', 'base.hbs');
  const templateSource = fs.readFileSync(fs.existsSync(templateFile) ? templateFile : baseFile, 'utf-8');

  const template = Handlebars.compile(templateSource);
  const html = template({ record, sections, config });
  return html;
}
