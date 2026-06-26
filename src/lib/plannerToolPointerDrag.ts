const DRAG_THRESHOLD_PX = 4;

export type PlannerToolPointerDragCallbacks = {
  onDragStart: (toolId: string) => void;
  onDragMove: (clientX: number, clientY: number) => void;
  onDragEnd: (toolId: string, clientX: number, clientY: number) => void;
  onDragCancel: () => void;
};

type ActiveDrag = {
  toolId: string;
  startX: number;
  startY: number;
  dragging: boolean;
  captureEl: HTMLElement;
  pointerId: number;
};

function startDocumentDrag(
  active: ActiveDrag,
  callbacks: PlannerToolPointerDragCallbacks
) {
  const onPointerMove = (ev: PointerEvent) => {
    if (!active.dragging) {
      const dx = ev.clientX - active.startX;
      const dy = ev.clientY - active.startY;
      if (dx * dx + dy * dy < DRAG_THRESHOLD_PX * DRAG_THRESHOLD_PX) return;
      active.dragging = true;
      callbacks.onDragStart(active.toolId);
    }
    ev.preventDefault();
    callbacks.onDragMove(ev.clientX, ev.clientY);
  };

  const releaseCapture = () => {
    try {
      if (active.captureEl.hasPointerCapture(active.pointerId)) {
        active.captureEl.releasePointerCapture(active.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const cleanup = () => {
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerUp, { capture: true });
    document.removeEventListener("pointercancel", onPointerCancel, { capture: true });
    releaseCapture();
  };

  const onPointerUp = (ev: PointerEvent) => {
    cleanup();
    if (active.dragging) {
      callbacks.onDragEnd(active.toolId, ev.clientX, ev.clientY);
    }
  };

  const onPointerCancel = () => {
    cleanup();
    if (active.dragging) {
      callbacks.onDragCancel();
    }
  };

  document.addEventListener("pointermove", onPointerMove, { passive: false });
  document.addEventListener("pointerup", onPointerUp, { capture: true });
  document.addEventListener("pointercancel", onPointerCancel, { capture: true });
}

/**
 * Pointer-based drag for a single inline tool chip root element.
 */
export function bindPlannerToolPointerDrag(
  root: HTMLElement,
  toolId: string,
  callbacks: PlannerToolPointerDragCallbacks,
  signal: AbortSignal
) {
  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const handle = (e.target as HTMLElement).closest("[data-drag-handle]");
    if (!handle || !root.contains(handle)) return;

    e.preventDefault();
    e.stopPropagation();

    const captureEl = handle instanceof HTMLElement ? handle : root;
    try {
      captureEl.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    startDocumentDrag(
      {
        toolId,
        startX: e.clientX,
        startY: e.clientY,
        dragging: false,
        captureEl,
        pointerId: e.pointerId,
      },
      callbacks
    );
  };

  root.addEventListener("pointerdown", onPointerDown, { signal, capture: true });
}

/**
 * Delegate pointer drag for all inline tools inside a flow editor.
 * Survives tool chip re-mounts because the listener stays on the editor root.
 */
export function bindPlannerEditorToolPointerDrag(
  editor: HTMLElement,
  callbacksFor: (toolId: string) => PlannerToolPointerDragCallbacks,
  signal: AbortSignal
) {
  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;

    const handle = (e.target as HTMLElement).closest("[data-drag-handle]");
    if (!handle || !editor.contains(handle)) return;

    const holder = handle.closest<HTMLElement>("[data-segment-id]");
    const toolId = holder?.dataset.segmentId;
    if (!toolId) return;

    e.preventDefault();
    e.stopPropagation();

    const captureEl = handle instanceof HTMLElement ? handle : editor;
    try {
      captureEl.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    startDocumentDrag(
      {
        toolId,
        startX: e.clientX,
        startY: e.clientY,
        dragging: false,
        captureEl,
        pointerId: e.pointerId,
      },
      callbacksFor(toolId)
    );
  };

  editor.addEventListener("pointerdown", onPointerDown, { signal, capture: true });
}
