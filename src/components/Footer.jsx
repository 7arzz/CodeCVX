export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="divider" style={{ marginBottom: "24px" }} />
      <p>
        Built with <span>♥</span> by <span>Tarzz</span> using React &amp; Vite · {year}
      </p>
    </footer>
  );
}
