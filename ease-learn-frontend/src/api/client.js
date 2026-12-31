const API_BASE_URL = (
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  '/api'
).replace(/\/$/, '');

export const apiRequest = async (path, options = {}) => {
  const { skipUnauthorizedEvent = false, headers: customHeaders = {}, ...rest } = options;
  const headers = {
    'Content-Type': 'application/json',
    ...customHeaders,
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: 'include',
      ...rest,
      headers,
    });
  } catch (_networkErr) {
    const error = new Error(
      'Unable to reach the Ease-Learn server. Please check your connection and try again.'
    );
    error.status = 0;
    throw error;
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => null);
  }

  if (!response.ok) {
    if (response.status === 401 && !skipUnauthorizedEvent && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('el:unauthorized'));
    }

    const message =
      (data && data.message) ||
      (response.status === 401
        ? 'Your session has expired. Please sign in again.'
        : 'Something went wrong. Please try again.');
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

export { API_BASE_URL };
