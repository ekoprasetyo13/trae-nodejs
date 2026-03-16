/**
 * Standard API response formatter
 * @param {number} code - HTTP status code
 * @param {string} status - Response status (success, error, fail)
 * @param {string} message - Response message
 * @param {any} data - Response payload (optional)
 */
export const standardResponse = (code, status, message, data = null) => {
  const response = {
    code,
    status,
    message
  };

  if (data !== null) {
    response.data = data;
  }

  return response;
};

export const successResponse = (res, message, data = null, code = 200) => {
  return res.status(code).json(standardResponse(code, 'success', message, data));
};

export const errorResponse = (res, message, code = 500, data = null) => {
  return res.status(code).json(standardResponse(code, 'error', message, data));
};
