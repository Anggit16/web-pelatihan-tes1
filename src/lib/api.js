const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

let csrfTokenPromise;

async function loadCsrfToken() {
  if (!csrfTokenPromise) {
    csrfTokenPromise = fetch(`${apiBaseUrl}/csrf-token`, {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok || !payload.token) {
          throw new Error(payload.message || 'Token keamanan tidak dapat dimuat.');
        }
        return payload.token;
      })
      .catch((error) => {
        csrfTokenPromise = null;
        throw error;
      });
  }

  return csrfTokenPromise;
}

export function resetCsrfToken() {
  csrfTokenPromise = null;
}

export async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = new Headers(options.headers || {});
  headers.set('Accept', 'application/json');

  if (options.body !== undefined && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    headers.set('X-CSRF-TOKEN', await loadCsrfToken());
  }

  let response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      method,
      headers,
      credentials: 'include',
      body:
        options.body !== undefined && !(options.body instanceof FormData)
          ? JSON.stringify(options.body)
          : options.body,
    });
  } catch (error) {
    error.isNetworkError = true;
    throw error;
  }

  const payload = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload?.message || 'Permintaan ke server gagal.');
    error.status = response.status;
    error.errors = payload?.errors || null;
    throw error;
  }

  return payload;
}
