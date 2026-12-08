/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import type { InterventionReport } from '../hooks/useReportingObserver';
import './ReportPanel.css';

interface ReportPanelProps {
    reports: InterventionReport[];
    isIntervened: boolean;
    onClear: () => void;
}

export function ReportPanel({ reports, isIntervened, onClear }: ReportPanelProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Keep the newest report in view.
    useEffect(() => {
        const list = scrollRef.current;
        if (list) list.scrollTop = list.scrollHeight;
    }, [reports]);

    return (
        <section className={`report-panel ${isIntervened ? 'intervened' : ''}`}>
            <header className="report-header">
                <div className="flex items-center gap-3">
                    <h2 className="text-title-large">Intervention Reports</h2>
                    {isIntervened && (
                        <div className="chip chip-error">
                            <span className="status-dot status-dot-pulse"></span>
                            Intervention Active
                        </div>
                    )}
                </div>
                {reports.length > 0 && (
                    <button className="btn btn-text" onClick={onClear}>
                        Clear
                    </button>
                )}
            </header>

            <div className="report-content" ref={scrollRef}>
                {reports.length === 0 ? (
                    <div className="report-empty">
                        <div className="empty-icon">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14,2 14,8 20,8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                            </svg>
                        </div>
                        <h3 className="text-title-medium">No Reports Yet</h3>
                        <p className="text-body-medium">
                            Run a simulation to trigger Chrome's Heavy Ad Intervention.
                            Reports will appear here when detected.
                        </p>
                    </div>
                ) : (
                    <div className="report-list">
                        {reports.map((report, idx) => (
                            <article key={idx} className="report-card">
                                <header className="report-card-header">
                                    <div className="report-type">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                                        </svg>
                                        <span className="text-label-large">Intervention</span>
                                    </div>
                                    <time className="report-time text-label-small">
                                        {report.timestamp.toLocaleTimeString()}
                                    </time>
                                </header>

                                <dl className="report-body">
                                    <div className="report-field">
                                        <dt className="field-label">ID</dt>
                                        <dd className="field-value text-mono">{report.id}</dd>
                                    </div>
                                    <div className="report-field">
                                        <dt className="field-label">Message</dt>
                                        <dd className="field-value">{report.message}</dd>
                                    </div>
                                    <div className="report-field">
                                        <dt className="field-label">Page URL</dt>
                                        <dd className="field-value text-mono url">{report.url}</dd>
                                    </div>
                                </dl>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
