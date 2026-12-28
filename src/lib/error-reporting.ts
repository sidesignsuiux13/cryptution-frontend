/** Client-side error reporting hook. Extend here for Sentry or similar. */
export function reportClientError(error: unknown, context: Record<string, unknown> = {}) {
  if (import.meta.env.DEV) {
    console.error("[client error]", error, context);
  }
}
