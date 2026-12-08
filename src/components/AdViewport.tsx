/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { RefObject } from 'react';
import './AdViewport.css';

interface AdViewportProps {
    adUrl: string;
    iframeKey: number;
    iframeRef: RefObject<HTMLIFrameElement | null>;
    onLoad: () => void;
    isRunning: boolean;
    isIntervened: boolean;
    onReset: () => void;
}

export function AdViewport({ adUrl, iframeKey, iframeRef, onLoad, isRunning, isIntervened, onReset }: AdViewportProps) {
    return (
        <section className="ad-viewport-section">
            <header className="panel-header">
                <div className="flex items-center gap-3">
                    <h2 className="text-title-large">Ad Viewport</h2>
                    <div className={`chip ${isIntervened ? 'chip-error' : 'chip-success'}`}>
                        <span className={`status-dot ${isIntervened ? '' : 'status-dot-pulse'}`}></span>
                        {isIntervened ? 'Ad Removed' : 'Ad Tagged'}
                    </div>
                </div>
                <p className="text-body-medium panel-subtitle">
                    Classified as an ad via <code>?ad_filterlist_demo_param=1</code> — avoid clicking inside the ad so user activation doesn't exempt it
                </p>
            </header>

            <div className="viewport-container">
                <div className="viewport-frame">
                    <div className="viewport-status-bar">
                        <span className="text-mono text-label-small">300 × 250</span>
                        <div className="flex items-center gap-2">
                            <span className="running-indicator" data-active={isRunning} aria-hidden={!isRunning}>
                                <svg className="spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                </svg>
                                Running
                            </span>
                            <button
                                className="btn btn-icon viewport-control"
                                onClick={onReset}
                                title="Reset ad iframe"
                                aria-label="Reset ad iframe"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                                    <path d="M21 3v5h-5" />
                                    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                                    <path d="M3 21v-5h5" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="iframe-wrapper">
                        <iframe
                            id="ad-frame"
                            key={iframeKey}
                            ref={iframeRef}
                            src={adUrl}
                            width="300"
                            height="250"
                            title="Ad Simulation Target"
                            onLoad={onLoad}
                            className="ad-iframe"
                        />
                    </div>
                </div>

                <div className="viewport-info">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 16v-4" />
                        <path d="M12 8h.01" />
                    </svg>
                    <span>
                        Disable <code>chrome://flags/#heavy-ad-privacy-mitigations</code> for deterministic repeated testing. Inspect <strong>Application &gt; Ads</strong> in DevTools to highlight ad frames.
                    </span>
                </div>
            </div>
        </section>
    );
}
