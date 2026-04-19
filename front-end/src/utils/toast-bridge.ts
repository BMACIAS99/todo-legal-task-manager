let onSuccess: ((message: string) => void) | null = null;
let onError: ((message: string) => void) | null = null;

export function registerHttpToastHandlers(handlers: {
  success: (message: string) => void;
  error: (message: string) => void;
}): void {
  onSuccess = handlers.success;
  onError = handlers.error;
}

export function notifyHttpSuccess(message: string): void {
  onSuccess?.(message);
}

export function notifyHttpError(message: string): void {
  onError?.(message);
}
