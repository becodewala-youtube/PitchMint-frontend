/**
 * Global error message extraction utility.
 * Extracts a readable error string from unknown error types (Axios error, Error, string, etc.).
 */
function extractValidationMessages(errors: unknown): string | null {
  if (!Array.isArray(errors) || errors.length === 0) {
    return null;
  }

  const messages: string[] = [];
  for (const item of errors) {
    let text: string | null = null;
    if (typeof item === 'string') {
      text = item.trim();
    } else if (item && typeof item === 'object') {
      const record = item as { msg?: unknown; message?: unknown };
      if (typeof record.msg === 'string') {
        text = record.msg.trim();
      } else if (typeof record.message === 'string') {
        text = record.message.trim();
      }
    }

    if (text && !messages.includes(text)) {
      messages.push(text);
    }
  }

  return messages.length > 0 ? messages.join('; ') : null;
}

export function getErrorMessage(error: unknown, fallbackMessage = 'An error occurred'): string {
  if (error === null || error === undefined) {
    return fallbackMessage;
  }
  if (typeof error === 'string') return error;

  if (typeof error === 'object') {
    const err = error as {
      response?: {
        data?: {
          message?: string;
          error?: string;
          errors?: unknown;
        };
      };
      message?: string;
    };

    if (err.response?.data?.message && typeof err.response.data.message === 'string') {
      return err.response.data.message;
    }

    const validationMessage = extractValidationMessages(err.response?.data?.errors);
    if (validationMessage) {
      return validationMessage;
    }

    if (err.response?.data?.error && typeof err.response.data.error === 'string') {
      return err.response.data.error;
    }
    if (err.message && typeof err.message === 'string') {
      return err.message;
    }
  }

  return fallbackMessage;
}

// Bind to globalThis so ambient function calls resolve at runtime across browsers, node, and tests
if (typeof globalThis !== 'undefined') {
  (globalThis as unknown as { getErrorMessage: typeof getErrorMessage }).getErrorMessage = getErrorMessage;
}
