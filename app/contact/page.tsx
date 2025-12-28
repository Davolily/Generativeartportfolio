export default function ContactPage() {
    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '600px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>Get in Touch</h1>

            <div style={{ background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
                <p style={{ marginBottom: '2rem', opacity: 0.7 }}>
                    Interested in collaborating or commissioning a piece?
                    Drop me a line.
                </p>

                <a href="mailto:hello@genart.studio" className="btn btn-primary">
                    Send Email
                </a>
            </div>
        </div>
    );
}
