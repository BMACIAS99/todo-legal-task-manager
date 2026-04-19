export function formatValidationBody(body: Record<string, unknown>): string {
  const parts: string[] = [];

  function walk(prefix: string, val: unknown): void {
    /* 
      Method to recursively walk through the validation error object and format it into a readable string.
    */
    if (val === null || val === undefined) return;
    if (Array.isArray(val)) {
      const msgs = val.map(String).filter(Boolean);
      if (msgs.length) parts.push(`${prefix}: ${msgs.join(", ")}`);
      return;
    }
    if (typeof val === "object") {
      for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
        const next = prefix ? `${prefix}.${k}` : k;
        walk(next, v);
      }
      return;
    }
    if (typeof val === "string" && val.trim()) {
      parts.push(`${prefix}: ${val}`);
    }
  }

  for (const [k, v] of Object.entries(body)) {
    walk(k, v);
  }
  return parts.length ? parts.join("\n") : "Error de validación.";
}

export function errorMessageFromResponseData(data: unknown): string {
  /* 
      Method to extract an error message from the API response data.
  */
  if (!data || typeof data !== "object") {
    return "Ha ocurrido un error.";
  }
  const d = data as Record<string, unknown>;

  if (d.errores_validacion && typeof d.errores_validacion === "object") {
    return formatValidationBody(
      d.errores_validacion as Record<string, unknown>,
    );
  }
  if (typeof d.error === "string" && d.error.trim()) {
    return d.error;
  }
  if (d.error && typeof d.error === "object") {
    return formatValidationBody(d.error as Record<string, unknown>);
  }
  return "Ha ocurrido un error.";
}

export function successMessageFromResponseData(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const m = (data as Record<string, unknown>).message;
  return typeof m === "string" && m.trim() ? m : null;
}
