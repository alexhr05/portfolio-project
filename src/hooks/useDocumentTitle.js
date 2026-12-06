import { useEffect } from "react";

const SITE_NAME = "Alex Hristov";

// Sets the browser tab title for the current page, e.g.
// useDocumentTitle("Blind Helper") -> "Blind Helper | Alex Hristov".
// Without a title it uses the site's default title (same as index.html).
function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | Software Developer Portfolio`;
  }, [title]);
}

export default useDocumentTitle;
