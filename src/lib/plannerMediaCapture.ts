export type PlannerMediaKind = "voice" | "video";

export function isMediaPermissionDenied(error: unknown): boolean {
  const name = error instanceof DOMException ? error.name : "";
  return name === "NotAllowedError" || name === "PermissionDeniedError";
}

export async function requestPlannerMediaStream(
  kind: PlannerMediaKind
): Promise<MediaStream> {
  return navigator.mediaDevices.getUserMedia(
    kind === "voice"
      ? { audio: true }
      : { video: { facingMode: "user" }, audio: true }
  );
}

export function plannerMediaErrorMessage(
  error: unknown,
  kind: PlannerMediaKind
): { title: string; description: string } {
  const device = kind === "voice" ? "Microphone" : "Camera";
  const name = error instanceof DOMException ? error.name : "";

  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return {
      title: `${device} access needed`,
      description:
        kind === "voice"
          ? "Click Allow when your browser asks. If no popup appeared, open site settings (lock icon in the address bar) and allow the microphone."
          : "Click Allow when your browser asks. If no popup appeared, open site settings (lock icon in the address bar) and allow the camera and microphone.",
    };
  }

  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return {
      title: `${device} not found`,
      description: `Connect a ${kind === "voice" ? "microphone" : "camera"} and try again.`,
    };
  }

  if (name === "NotReadableError" || name === "TrackStartError") {
    return {
      title: `${device} is busy`,
      description: "Close other apps using your camera or microphone, then try again.",
    };
  }

  return {
    title: `${device} access needed`,
    description:
      kind === "voice"
        ? "Could not access the microphone. Check browser permissions and try again."
        : "Could not access the camera. Check browser permissions and try again.",
  };
}
