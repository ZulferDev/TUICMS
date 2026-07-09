export function validateFrontmatter(data: Record<string, unknown>): string[] {
  const errors: string[] = [];
  for (const field of ['title', 'slug']) {
    if (typeof data[field] !== 'string' || data[field].trim() === '') errors.push(`${field}: required string`);
  }
  if (data.status !== undefined && data.status !== 'draft' && data.status !== 'published') {
    errors.push('status: must be draft or published');
  }
  return errors;
}
