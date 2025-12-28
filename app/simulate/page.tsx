import SwarmSimulation from '@/components/ui/SwarmSimulation';
import Link from 'next/link';

export default function SimulatePage() {
    return (
        <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
            <SwarmSimulation />

            <div style={{ position: 'absolute', top: '2rem', right: '2rem', zIndex: 10 }}>
                <Link href="/" className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
                    Exit Simulation
                </Link>
            </div>
        </div>
    );
}
