export function revokeObjectUrlSafely(url: string | null | undefined): void {
  if (url && url.startsWith("blob:")) {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore already-revoked object URLs
    }
  }
}

export function downloadBlobSafely(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  // Keep URL alive briefly so iOS Safari share/download sheet can read the stream
  window.setTimeout(() => {
    revokeObjectUrlSafely(objectUrl);
  }, 15_000);
}