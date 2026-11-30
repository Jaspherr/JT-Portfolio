export default function Footer() {
  return (
    <footer className="footer">
      {/* The closing signature: "JASPHER", cut off halfway at the bottom of
          the page. Screen readers get the name once, as plain text; the
          split letters are decorative.

          It rises in through the footerWordmark scroll timeline, not
          data-draft: the draft observer honours the hidden state's
          clip-path, and at the very end of the page that clip can never
          reach its trigger line, so the word would stay hidden. */}
      <div className="footer-wordmark">
        <span className="sr-only">Jaspher</span>
        <span className="footer-wordmark-text" aria-hidden="true">
          <span className="footer-wordmark-solid">JAS</span>
          <span className="footer-wordmark-line">PHER</span>
        </span>
      </div>
    </footer>
  );
}
