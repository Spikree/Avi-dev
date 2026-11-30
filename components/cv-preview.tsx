"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiDownload, FiExternalLink, FiX } from "react-icons/fi";
import { profile } from "@/lib/data";

const fileName = "Avishkar_Mahalingpure_Resume.pdf";

// A button that opens the CV in a preview dialog, with download as an option
// rather than the default. Uses the native <dialog> so focus trapping, Esc to
// close and stacking above the paper grain all come for free.
export function CvButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    // Stop the page scrolling behind the dialog
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className ?? "btn btn-paper"}
        aria-haspopup="dialog"
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        aria-label="CV preview"
        onClose={() => setOpen(false)}
        // Clicking the backdrop (the dialog element itself, outside the panel) closes it
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="m-auto h-[min(92dvh,1100px)] w-[min(94vw,900px)] max-h-none max-w-none overflow-visible bg-transparent p-0 text-ink backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col overflow-hidden rounded-[26px] border-2 border-ink bg-paper-light shadow-hard-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-mustard px-4 py-3 sm:px-5">
            <p className="kicker">CV</p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-paper"
              >
                <FiExternalLink /> <span className="hidden sm:inline">Open in new tab</span>
                <span className="sm:hidden">Open</span>
              </a>
              <a href={profile.resume} download={fileName} className="btn btn-sm btn-tang">
                <FiDownload /> Download
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close preview"
                className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper-light transition-colors hover:bg-paper-deep"
              >
                <FiX />
              </button>
            </div>
          </div>

          {/* Only load the PDF once someone asks to see it */}
          {open && (
            <object
              data={`${profile.resume}#view=FitH`}
              type="application/pdf"
              className="h-full w-full flex-1 bg-paper-deep"
            >
              {/* Shown where the browser can't render PDFs inline (most phones) */}
              <div className="grid h-full place-items-center p-8 text-center">
                <div>
                  <p className="font-display text-2xl font-bold">
                    Your browser can&apos;t preview PDFs here.
                  </p>
                  <p className="mt-2 text-ink-soft">
                    Open it in a new tab or download a copy instead.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={profile.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-paper"
                    >
                      <FiExternalLink /> Open in new tab
                    </a>
                    <a href={profile.resume} download={fileName} className="btn btn-tang">
                      <FiDownload /> Download
                    </a>
                  </div>
                </div>
              </div>
            </object>
          )}
        </div>
      </dialog>
    </>
  );
}
