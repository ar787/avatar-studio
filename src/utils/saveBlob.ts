const CLEAN_UP_DELAY_MS = 10 * 60_000;

export function saveBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const frame = document.createElement('iframe');
  frame.hidden = true;
  document.body.appendChild(frame);

  const frameDocument = frame.contentDocument ?? document;
  const link = frameDocument.createElement('a');
  link.href = url;
  link.download = fileName;
  frameDocument.body.appendChild(link);
  link.click();

  setTimeout(() => {
    frame.remove();
    URL.revokeObjectURL(url);
  }, CLEAN_UP_DELAY_MS);
}
