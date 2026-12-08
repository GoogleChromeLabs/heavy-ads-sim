/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback } from 'react';
import { useReportingObserver } from './hooks/useReportingObserver';
import { useSimulation, type SimulationType } from './hooks/useSimulation';
import { SimulationPanel } from './components/SimulationPanel';
import { AdViewport } from './components/AdViewport';
import { ReportPanel } from './components/ReportPanel';
import './App.css';

// Chrome's filter-list demo parameter makes Chrome tag this iframe as an ad:
// https://developer.chrome.com/docs/ads/detection#manual_testing_with_demo_rule
const AD_URL = '/creative/headphones.html?ad_filterlist_demo_param=1';

function App() {
    const simulation = useSimulation();
    const { reports, isIntervened, resetIntervened, clearReports } = useReportingObserver(simulation.stopSimulation);
    const { startSimulation, resetIframe } = simulation;

    const handleTrigger = useCallback((type: SimulationType) => {
        resetIntervened();
        startSimulation(type);
    }, [resetIntervened, startSimulation]);

    const handleReset = useCallback(() => {
        resetIntervened();
        resetIframe();
    }, [resetIntervened, resetIframe]);

    return (
        <div className="app">
            <header className="app-bar">
                <div className="app-bar-brand">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                    </svg>
                    <h1 className="app-bar-title">Heavy Ads Simulator</h1>
                </div>

                <div className="app-bar-status">
                    <div className={`chip ${isIntervened ? 'chip-error' : 'chip-success'}`}>
                        <span className="status-dot status-dot-pulse"></span>
                        {isIntervened ? 'Intervention Detected' : 'Monitoring Active'}
                    </div>
                </div>
            </header>

            <main className="main-content">
                <div className="container">
                    <div className="layout-grid">
                        <div className="left-column">
                            <SimulationPanel
                                onTrigger={handleTrigger}
                                activeType={simulation.activeType}
                                isRunning={simulation.isRunning}
                            />

                            <AdViewport
                                adUrl={AD_URL}
                                iframeKey={simulation.iframeKey}
                                iframeRef={simulation.iframeRef}
                                onLoad={simulation.onIframeLoad}
                                isRunning={simulation.isRunning}
                                isIntervened={isIntervened}
                                onReset={handleReset}
                            />
                        </div>

                        <div className="right-column">
                            <ReportPanel reports={reports} isIntervened={isIntervened} onClear={clearReports} />
                        </div>
                    </div>
                </div>
            </main>

            <footer className="app-footer">
                <p>
                    Chrome's Heavy Ad Intervention unloads ad-tagged iframes that use excessive CPU or network resources.
                    <a href="https://developer.chrome.com/docs/web-platform/heavy-ads-intervention" target="_blank" rel="noopener noreferrer">
                        Heavy ad intervention docs
                    </a>
                    <a href="https://developer.chrome.com/docs/ads/detection" target="_blank" rel="noopener noreferrer">
                        Ad detection docs
                    </a>
                </p>
            </footer>
        </div>
    );
}

export default App;
