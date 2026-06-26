/** Accepted MIME types for ID document upload. */
export const DOCUMENT_FILE_ACCEPT = "image/*,application/pdf";

export type DocumentPickerSession = {
  dismiss: () => void;
};

/**
 * Opens a one-shot native file picker. The returned session can dismiss the
 * picker early (e.g. when the user drag-drops instead). Removing the ephemeral
 * input from the DOM is the standard way to cancel a pending legacy picker.
 */
export function openDocumentFilePicker(): {
  promise: Promise<File | null>;
  session: DocumentPickerSession;
} {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = DOCUMENT_FILE_ACCEPT;
  input.multiple = false;
  input.style.cssText =
    "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;top:-1px;left:-1px;";

  let settled = false;

  const dismiss = () => {
    settle(null);
  };

  const settle = (file: File | null) => {
    if (settled) return;
    settled = true;
    window.removeEventListener("focus", onWindowFocus);
    input.remove();
    resolvePromise(file);
  };

  let resolvePromise!: (file: File | null) => void;
  const promise = new Promise<File | null>((resolve) => {
    resolvePromise = resolve;
  });

  const onWindowFocus = () => {
    window.setTimeout(() => {
      if (!settled && !input.files?.length) {
        settle(null);
      }
    }, 400);
  };

  input.addEventListener(
    "change",
    () => {
      settle(input.files?.[0] ?? null);
    },
    { once: true }
  );

  document.body.appendChild(input);
  window.addEventListener("focus", onWindowFocus);

  input.click();

  return {
    promise,
    session: { dismiss },
  };
}

/** Returns focus to the page after the OS file dialog closes. */
export function releaseFilePickerFocus(): void {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  window.focus();
}
