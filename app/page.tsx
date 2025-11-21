import Image from "next/image";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background:
          "radial-gradient(circle at top, #fff7e6 0, #fdf2ff 40%, #f5f5f5 100%)",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "480px",
          width: "100%",
          background: "white",
          borderRadius: "1.5rem",
          padding: "2rem",
          boxShadow: "0 20px 45px rgba(15, 23, 42, 0.15)",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "0.85rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a855f7", marginBottom: "0.75rem" }}>
          Coming Soon
        </div>

        <h1
          style={{
            fontSize: "1.8rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
            color: "#111827",
          }}
        >
          Yugan&apos;s Ear Piercing Ceremony
        </h1>

        <p style={{ fontSize: "0.95rem", color: "#4b5563", marginBottom: "1.25rem" }}>
          We&apos;re preparing a special page with all the details, photos, and memories
          from the function. Please check back closer to the event date.
        </p>

        <div
          style={{
            backgroundColor: "#f9fafb",
            borderRadius: "1rem",
            padding: "1rem",
            marginBottom: "1.25rem",
            border: "1px solid #e5e7eb",
          }}
        >
          <div style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "#6b7280", marginBottom: "0.4rem", letterSpacing: "0.08em" }}>
            Event Details
          </div>
          <div style={{ fontSize: "0.95rem", color: "#111827", fontWeight: 600 }}>
            Ear Piercing Function for Yugan
          </div>
          <div style={{ fontSize: "0.9rem", color: "#4b5563", marginTop: "0.25rem" }}>
            Date: <strong>DD MMMM YYYY</strong> <br />
            Time: <strong>HH:MM AM/PM</strong> <br />
            Venue: <strong>Your Hall / Temple Name, City</strong>
          </div>
        </div>

        <p style={{ fontSize: "0.9rem", color: "#6b7280", marginBottom: "1.25rem" }}>
          This link is shared on the invitation card. You can revisit this page anytime
          to see updated details or photos.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {/* Replace the href below with your actual Google Maps location when ready */}
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0.7rem 1rem",
              borderRadius: "999px",
              border: "1px solid #e5e7eb",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "#111827",
              backgroundColor: "#f3e8ff",
            }}
          >
            📍 Venue location (coming soon)
          </a>

          {/* Optional: mailto for RSVP */}
          <a
            href="mailto:youremail@example.com?subject=Regarding Yugan Ear Piercing Function"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0.65rem 1rem",
              borderRadius: "999px",
              border: "1px solid #e5e7eb",
              textDecoration: "none",
              fontSize: "0.85rem",
              color: "#4b5563",
            }}
          >
            ✉️ Contact family for more details
          </a>
        </div>

        <div
          style={{
            marginTop: "1.5rem",
            fontSize: "0.75rem",
            color: "#9ca3af",
          }}
        >
          With love,  
          <br />
          <strong>Arun &amp; Family</strong>
        </div>
      </div>
    </main>
  );
}
