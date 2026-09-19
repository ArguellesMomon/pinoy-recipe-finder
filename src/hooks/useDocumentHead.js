import { useEffect } from "react";

const SITE_NAME = "Sarap Atbp.";

/**
 * Sets the document title and meta description for the current page.
 * Restores the previous values on unmount so navigating away cleans up.
 */
export function useDocumentHead({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

    let meta = document.querySelector('meta[name="description"]');
    let createdMeta = false;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
      createdMeta = true;
    }
    const previousDescription = meta.getAttribute("content");
    if (description) meta.setAttribute("content", description);

    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        meta.remove();
      } else if (previousDescription !== null) {
        meta.setAttribute("content", previousDescription);
      }
    };
  }, [title, description]);
}
