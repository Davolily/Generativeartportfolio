import Link from 'next/link';
import GenerativeBackground from '@/components/ui/GenerativeBackground';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <GenerativeBackground />

            <div className={`container ${styles.content}`}>
                <div className={styles.badge}>
                    <span className={styles.badgeDot}></span>
                    LIVE SYSTEM v2.4
                </div>

                <h1 className={styles.title}>
                    Code as <span className={styles.accent}>Canvas</span>
                </h1>

                <p className={styles.description}>
                    A vibrant digital archive of algorithmic art and creative coding.
                    Exploring the intersection of mathematics, chaos theory, and visual aesthetics in a new light.
                </p>

                <div className={styles.actions}>
                    <Link href="/gallery" className="btn btn-primary">
                        View Latest Work
                    </Link>
                    <Link href="/docs" className="btn btn-outline">
                        Read the Docs
                    </Link>
                </div>
            </div>

            {/* Decorative gradient blobs */}
            <div className={styles.blob1}></div>
            <div className={styles.blob2}></div>
        </section>
    );
}
