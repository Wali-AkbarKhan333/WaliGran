"use client";

import { Box, X } from "lucide-react";
import { createElement, useEffect, useRef, useState } from "react";

interface ArViewButtonProps {
  labels: {
    open: string;
    title: string;
    help: string;
    launch: string;
    unsupported: string;
    loading: string;
    error: string;
    close: string;
    modelAlt: string;
  };
}

type ViewerState = "loading" | "ready" | "unsupported" | "error";

interface ModelViewerElement extends HTMLElement {
  readonly canActivateAR: boolean;
}

/**
 * Phones only: opens the hero's 3D model in a viewer that can place it in the
 * room. The viewer library is downloaded when the button is tapped.
 */
export function ArViewButton({ labels }: Readonly<ArViewButtonProps>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewerRef = useRef<ModelViewerElement>(null);

  const [isPhone, setIsPhone] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isLibraryLoaded, setIsLibraryLoaded] = useState(false);
  const [state, setState] = useState<ViewerState>("loading");

  useEffect(() => {
    setIsPhone(
      window.matchMedia("(pointer: coarse)").matches ||
        /Android|iPhone|iPad/i.test(navigator.userAgent)
    );
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;

    if (!isOpen || !isLibraryLoaded || !viewer) {
      return;
    }

    const onLoad = () =>
      setState(viewer.canActivateAR ? "ready" : "unsupported");
    const onError = () => setState("error");
    const onArStatus = (event: Event) => {
      if ((event as CustomEvent<{ status: string }>).detail.status === "failed") {
        setState("unsupported");
      }
    };

    viewer.addEventListener("load", onLoad);
    viewer.addEventListener("error", onError);
    viewer.addEventListener("ar-status", onArStatus);

    return () => {
      viewer.removeEventListener("load", onLoad);
      viewer.removeEventListener("error", onError);
      viewer.removeEventListener("ar-status", onArStatus);
    };
  }, [isOpen, isLibraryLoaded]);

  async function open() {
    setState("loading");
    setIsOpen(true);
    dialogRef.current?.showModal();

    try {
      await import("@google/model-viewer");
      setIsLibraryLoaded(true);
    } catch {
      setState("error");
    }
  }

  if (!isPhone) {
    return null;
  }

  const message = {
    loading: labels.loading,
    ready: labels.help,
    unsupported: labels.unsupported,
    error: labels.error,
  }[state];

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-xs)] font-semibold text-white underline decoration-white/40 underline-offset-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Box aria-hidden="true" className="h-5 w-5" />
        {labels.open}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="ar-view-title"
        onClose={() => setIsOpen(false)}
        className="m-auto w-[min(92vw,32rem)] rounded-[var(--radius-xl)] bg-white p-5 text-[var(--text-primary)] backdrop:bg-[#061b2f]/70"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="ar-view-title" className="text-xl font-bold">
            {labels.title}
          </h2>
          <button
            type="button"
            aria-label={labels.close}
            onClick={() => dialogRef.current?.close()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-[var(--gray-100)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 h-[48svh] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-primary-light)]">
          {isOpen && isLibraryLoaded
            ? createElement(
                "model-viewer",
                {
                  ref: viewerRef,
                  // Its canvas is positioned from the left, so RTL pushes it out of view.
                  dir: "ltr",
                  src: "/models/career-steps.glb",
                  alt: labels.modelAlt,
                  ar: true,
                  "ar-modes": "webxr scene-viewer quick-look",
                  "camera-controls": true,
                  "touch-action": "pan-y",
                  "auto-rotate": true,
                  autoplay: true,
                  "shadow-intensity": "1",
                  "camera-orbit": "-20deg 68deg auto",
                  style: { width: "100%", height: "100%" },
                },
                // Shown by model-viewer only when the phone supports AR.
                <button
                  key="launch"
                  slot="ar-button"
                  type="button"
                  className="absolute inset-x-4 bottom-4 min-h-12 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 text-lg font-semibold text-white"
                >
                  {labels.launch}
                </button>
              )
            : null}
        </div>

        <p role="status" className="mt-3 leading-7 text-[var(--text-secondary)]">
          {message}
        </p>
      </dialog>
    </>
  );
}
