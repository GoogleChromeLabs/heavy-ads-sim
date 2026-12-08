/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';

export interface InterventionReport {
    url: string;
    timestamp: Date;
    id: string;
    message: string;
}

// Chrome's report id when it unloads a heavy ad frame.
const HEAVY_AD_REPORT_ID = 'HeavyAdIntervention';

/**
 * Collects browser intervention reports. `isIntervened` flags a heavy ad removal since the
 * last `resetIntervened()`; `onIntervention` fires when one arrives (must be a stable callback).
 */
export function useReportingObserver(onIntervention: () => void) {
    const [reports, setReports] = useState<InterventionReport[]>([]);
    const [isIntervened, setIsIntervened] = useState(false);

    const resetIntervened = useCallback(() => setIsIntervened(false), []);
    const clearReports = useCallback(() => {
        setReports([]);
        setIsIntervened(false);
    }, []);

    useEffect(() => {
        if (!('ReportingObserver' in window)) return;

        const observer = new ReportingObserver((reportList) => {
            const newReports = reportList.map((report) => {
                const body = report.body as unknown as { id: string; message: string };
                return { url: report.url, timestamp: new Date(), id: body.id, message: body.message };
            });

            setReports((prev) => [...prev, ...newReports]);
            if (newReports.some((report) => report.id === HEAVY_AD_REPORT_ID)) {
                setIsIntervened(true);
                onIntervention();
            }
        }, { types: ['intervention'], buffered: true });

        observer.observe();
        return () => observer.disconnect();
    }, [onIntervention]);

    return { reports, isIntervened, resetIntervened, clearReports };
}
