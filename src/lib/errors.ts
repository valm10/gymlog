/** Turn anything thrown into a readable message. */
export function errorMessage(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}
