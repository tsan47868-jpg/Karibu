import Link from "next/link";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer style={{ background: "rgba(11,59,46,0.04)", borderTop: "1px solid rgba(15,74,56,0.1)", marginTop: 40 }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#17805e,#3fd39b)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
              <Icon name="building" size={16} />
            </span>
            <span style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: -0.5 }}>Karibu</span>
          </div>
          <p style={{ fontSize: 13, color: "#3f5e53", lineHeight: 1.5, maxWidth: 240 }}>Verified hotels, clinics and hospitals around Kakuma. Book, pay with M-Pesa, and get confirmation by SMS.</p>
        </div>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: "#0b3b2e" }}>Product</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#3f5e53" }}>
            <li><Link href="/search" style={{ color: "inherit", textDecoration: "none" }}>Explore places</Link></li>
            <li><Link href="/provider-signup" style={{ color: "inherit", textDecoration: "none" }}>List your business</Link></li>
            <li><Link href="/provider-login" style={{ color: "inherit", textDecoration: "none" }}>Provider login</Link></li>
            <li><Link href="/bookings" style={{ color: "inherit", textDecoration: "none" }}>My bookings</Link></li>
            <li><Link href="/saved" style={{ color: "inherit", textDecoration: "none" }}>Saved</Link></li>
            <li><Link href="/emergency" style={{ color: "inherit", textDecoration: "none" }}>Emergency</Link></li>
            <li><a href="/karibu.apk" download style={{ color: "inherit", textDecoration: "none" }}>Download Android app</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: "#0b3b2e" }}>Company</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#3f5e53" }}>
            <li><Link href="/about" style={{ color: "inherit", textDecoration: "none" }}>About us</Link></li>
            <li><Link href="/profile" style={{ color: "inherit", textDecoration: "none" }}>Account</Link></li>
            <li><Link href="/notifications" style={{ color: "inherit", textDecoration: "none" }}>Notifications</Link></li>
            <li><a href="mailto:support@karibu.app" style={{ color: "inherit", textDecoration: "none" }}>Contact support</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: "#0b3b2e" }}>Legal</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#3f5e53" }}>
            <li><Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms &amp; Conditions</Link></li>
            <li><Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</Link></li>
            <li><Link href="/cookies" style={{ color: "inherit", textDecoration: "none" }}>Cookie Policy</Link></li>
            <li><Link href="/acceptable-use" style={{ color: "inherit", textDecoration: "none" }}>Acceptable Use</Link></li>
          </ul>
        </div>
      </div>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "16px 24px 24px", borderTop: "1px solid rgba(15,74,56,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontSize: 12, color: "#3f5e53" }}>© 2026 Karibu. Built for Kakuma.</span>
        <span style={{ fontSize: 12, color: "#3f5e53" }}>Payments secured via M-Pesa · All providers verified</span>
      </div>
    </footer>
  );
}