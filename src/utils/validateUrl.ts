export function isValidUrlSyntactically(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
