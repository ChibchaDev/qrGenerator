export const downloadQr = (preview, fileName = "qr-code.png") => {
  const link = document.createElement("a");

  link.href = preview;
  link.download = fileName;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);
};