export function validateFields<T extends object>(
  data: T,
  requiredFields: ReadonlyArray<keyof T>
): boolean {

  for (const field of requiredFields) {

    const value = data[field];

    if (
      value === null ||
      value === undefined ||
      value === ''
    ) {
      return false;
    }
  }

  return true;
}