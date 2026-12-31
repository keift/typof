export const is_object = (value: unknown) => typeof value === 'object' && value !== null;

export const parse_object = (value: unknown) => {
  if (typeof value !== 'string') {
    return undefined;
  }

  try {
    const parsed = JSON.parse(value.trim()) as unknown;

    return is_object(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
};
