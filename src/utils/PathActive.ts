export function isPathActive(
  paths: string[],
  currentPath: string,
  projectPath: string
) {
  let newCurrentPath = currentPath;

  if (newCurrentPath.startsWith(`/${projectPath}`)) {
    newCurrentPath = newCurrentPath.substring(projectPath.length + 1);
  }

  return paths.some((route) => newCurrentPath.startsWith(route));
}
 