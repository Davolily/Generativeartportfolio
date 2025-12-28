import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>About Me</h1>

            <div style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.8 }}>
                <p style={{ marginBottom: '1.5rem' }}>
                    Welcome to GenArt Studio. I am a creative technologist passionate about the intersection of
                    mathematics, algorithms, and visual aesthetics.
                </p>
                <p>
                    My work explores how complex systems can emerge from simple rules.
                    Using tools like WebGL, Three.js, and custom shaders, I build real-time simulations
                    that live in the browser.
                </p>
            </div>
        </div>
    );
}
