import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.brand}>
                    <div className={styles.logoIcon}>{`{ }`}</div>
                    <h3>GenArt Studio</h3>
                </div>

                <p className={styles.tagline}>
                    Generative art is the collaboration between human creativity and machine precision.
                    Every reload is a new masterpiece.
                </p>

                <div className={styles.socials}>
                    {/* Placeholders for icons */}
                    <div className={styles.iconButton}>&lt; &gt;</div>
                    <div className={styles.iconButton}>@</div>
                    <div className={styles.iconButton}>O</div>
                </div>

                <div className={styles.copyright}>
                    © {new Date().getFullYear()} GenArt Studio. Built with Code & Light.
                </div>
            </div>
        </footer>
    );
}
