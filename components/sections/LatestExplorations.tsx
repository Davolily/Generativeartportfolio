import Link from 'next/link';
import styles from './LatestExplorations.module.css';

const EXPLORATIONS = [
    {
        id: 1,
        title: "Flow Fields v1",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
        slug: "flow-fields"
    },
    {
        id: 2,
        title: "Recursive Trees",
        image: "https://images.unsplash.com/photo-1518640165980-d3e0e2aa24e9?q=80&w=2670&auto=format&fit=crop",
        slug: "recursive-trees"
    },
    {
        id: 3,
        title: "Noise Landscapes",
        image: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?q=80&w=2670&auto=format&fit=crop",
        slug: "noise-landscapes"
    },
    {
        id: 4,
        title: "Particle Systems",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop",
        slug: "particle-systems"
    },
    {
        id: 5,
        title: "Voronoi Tesselation",
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2574&auto=format&fit=crop",
        slug: "voronoi"
    },
    {
        id: 6,
        title: "Rule 30",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop",
        slug: "rule-30"
    }
];

export default function LatestExplorations() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Latest Explorations</h2>
                        <p className={styles.subtitle}>Real-time rendered WebGL experiments in technicolor</p>
                    </div>
                    <Link href="/gallery" className={styles.viewArchive}>
                        VIEW ARCHIVE <span style={{ marginLeft: '4px' }}>→</span>
                    </Link>
                </div>

                <div className={styles.grid}>
                    {EXPLORATIONS.map((item) => (
                        <Link key={item.id} href={`/gallery/${item.slug}`} className={styles.card}>
                            <div
                                className={styles.cardImage}
                                style={{ backgroundImage: `url(${item.image})` }}
                            >
                                <div className={styles.cardOverlay}></div>
                            </div>
                            <div className={styles.cardLabel}>
                                {item.title}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
