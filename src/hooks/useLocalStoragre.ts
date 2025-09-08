export const getData = (key: string) => {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem(key);
    if (!data) {
      return null;
    } else {
      return data;
    }
  }
};

export const setData = <T>(key: string, data: T) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const removeData = (key: string) => {
  return new Promise<void>((resolve) => {
    localStorage.removeItem(key);
    resolve();
  });
};
