import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContent}`}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>{`{ }`}</span>
                    <span className={styles.logoText}>GenArt Studio</span>
                </Link>

                <div className={styles.links}>
                    <Link href="/gallery" className={styles.link}>Gallery</Link>
                    <Link href="/about" className={styles.link}>About Me</Link>
                    <Link href="/contact" className={styles.link}>Contact</Link>
                    <Link href="/simulate" className="btn btn-primary">Run Simulation</Link>
                </div>
            </div>
        </nav>
    );
}
