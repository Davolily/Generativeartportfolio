import Link from 'next/link';

export default function GalleryPage() {
    return (
        <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Gallery</h1>
            <p style={{ opacity: 0.7, maxWidth: '600px', margin: '0 auto 3rem' }}>
                A complete archive of all generative systems and sketches.
            </p>

            <div style={{ padding: '3rem', background: 'white', borderRadius: '16px', border: '1px dashed #ccc' }}>
                <p>Full gallery grid implementation coming soon...</p>
                <Link href="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>
                    Back Home
                </Link>
            </div>
        </div>
    );
}
