const STORAGE_KEY = "my-qrs";

export const getQrs = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveQr = (qr) => {
  const qrs = getQrs();

  qrs.unshift(qr);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(qrs));
};

export const deleteQr = (id) => {
  const qrs = getQrs().filter((qr) => qr.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(qrs));
};

export const updateQr = (updatedQr) => {
  const qrs = getQrs().map((qr) =>
    qr.id === updatedQr.id ? updatedQr : qr
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(qrs));
};

export const clearQrs = () => {
  localStorage.removeItem(STORAGE_KEY);
};