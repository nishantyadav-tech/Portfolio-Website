// ============================================================
//  Footer.jsx  –  Site footer
// ============================================================
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer>
      <p>© 2025 Nishant Yadav. Crafted with precision.</p>
      <p>{personalInfo.email}</p>
    </footer>
  );
}
