/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from 'react';
import type { SimulationType } from '../hooks/useSimulation';
import './SimulationPanel.css';

interface Simulation {
    type: SimulationType;
    title: string;
    description: string;
    threshold: string;
    accent: 'network' | 'peak' | 'total';
    icon: ReactNode;
}

const SIMULATIONS: Simulation[] = [
    {
        type: 'network',
        title: 'Network Load',
        description: 'Repeatedly downloads a 7 MB ad asset until Chrome removes the ad',
        threshold: '> 4 MB data transfer',
        accent: 'network',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                <path d="M12 12v9" />
                <path d="m8 17 4 4 4-4" />
            </svg>
        ),
    },
    {
        type: 'cpu-peak',
        title: 'CPU Peak',
        description: 'Keeps the main thread busy continuously',
        threshold: '> 15s usage in 30s window',
        accent: 'peak',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        ),
    },
    {
        type: 'cpu-total',
        title: 'CPU Total',
        description: 'Busy 40% of the time (~12s per 30s), ~2.5 min to reach 60s',
        threshold: '> 60s total CPU time',
        accent: 'total',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
            </svg>
        ),
    },
];

interface SimulationPanelProps {
    onTrigger: (type: SimulationType) => void;
    activeType: SimulationType | null;
    isRunning: boolean;
}

export function SimulationPanel({ onTrigger, activeType, isRunning }: SimulationPanelProps) {
    return (
        <section className="simulation-panel">
            <header className="panel-header">
                <h2 className="text-title-large">Simulation Tests</h2>
                <p className="text-body-medium panel-subtitle">
                    Trigger each Heavy Ad Intervention threshold in an ad-tagged iframe (keep tab focused during CPU Total)
                </p>
            </header>

            <div className="simulation-grid">
                {SIMULATIONS.map((sim) => {
                    const isActive = activeType === sim.type;
                    return (
                        <div key={sim.type} className={`simulation-card accent-${sim.accent} ${isActive ? 'active' : ''}`}>
                            <div className="simulation-card-header">
                                <div className="simulation-icon">{sim.icon}</div>
                                <div className="simulation-info">
                                    <h3 className="simulation-title">{sim.title}</h3>
                                    <p className="simulation-description">{sim.description}</p>
                                </div>
                            </div>

                            <div className="simulation-threshold">
                                <span className="threshold-label">Intervention Threshold</span>
                                <span className="threshold-value">{sim.threshold}</span>
                            </div>

                            <button className="btn simulation-trigger" onClick={() => onTrigger(sim.type)} disabled={isRunning}>
                                {isActive ? (
                                    <>
                                        <svg className="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                        </svg>
                                        Running...
                                    </>
                                ) : (
                                    <>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                        Start Test
                                    </>
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
