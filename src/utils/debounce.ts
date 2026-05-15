export const debounce = (func: () => void, delay: number) => {
  let debounceTimer: NodeJS.Timeout;

  const debouncedFunc = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(func, delay);
  };

  const cancel = () => {
    clearTimeout(debounceTimer);
  };

  return { debouncedFunc, cancel };
};
