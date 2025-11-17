export function buildFileUrl(req, filename) {
  if (!filename) return null;
  const protocol = req.protocol;
  const host = req.get('host');
  return `${protocol}://${host}/uploads/${filename}`;
}

export function parseJsonOrList(value) {
  if (!value) return undefined;
  if (Array.isArray(value)) return value;
  const trimmed = String(value).trim();
  if (!trimmed) return undefined;
  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed) || typeof parsed === 'object') {
      return parsed;
    }
  } catch {
    // fall through to comma split
  }
  if (trimmed.includes(',')) {
    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [trimmed];
}


