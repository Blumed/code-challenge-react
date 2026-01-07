import "@layouts/styles/DefaultFooter.css";

export function DefaultFooter() {
  const currentYear = new Date().getFullYear().toString();

  return (
    <footer className="layout-footer default">
      <p>
        &copy;{currentYear} ArtLook, All Rights Reserved | Digital images
        courtesy of the
        <a
          href="https://www.artic.edu/"
          rel="noopener noreferrer"
          target="_blank"
        >
          &nbsp;Art Institute of Chicago
        </a>
        .
      </p>
    </footer>
  );
}
