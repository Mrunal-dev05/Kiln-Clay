export function reportApplicationError(
  error: unknown,
  context: Record<string, unknown> = {},
): void {
  console.error("[Kiln & Clay] Application error", { error, ...context });
}
