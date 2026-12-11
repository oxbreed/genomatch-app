/** PostgREST / Postgres codes for a column or function the 1.1 migration has not added yet. */
const UNAVAILABLE_CODES = new Set(['42703', 'PGRST204', 'PGRST202', '42883', '42P01', 'PGRST205']);

type SchemaError = {
  code?: string | null;
  message?: string | null;
} | null;

/**
 * True when a 1.1-only column, table, or function is absent.
 * Login and onboarding must continue in that case.
 */
export function isSchemaFeatureUnavailable(error: SchemaError): boolean {
  if (!error) return false;
  const code = (error.code ?? '').toUpperCase();
  if (UNAVAILABLE_CODES.has(code)) return true;
  const message = (error.message ?? '').toLowerCase();
  return (
    message.includes('does not exist') ||
    message.includes('could not find') ||
    message.includes('schema cache')
  );
}
