/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';

export type SimulationType = 'network' | 'cpu-peak' | 'cpu-total';

/**
 * Owns the ad iframe lifecycle: each test remounts a fresh iframe, sends the trigger
 * command once it loads, and clears the running state when the ad reports completion.
 */
export function useSimulation() {
    const [activeType, setActiveType] = useState<SimulationType | null>(null);
    const [iframeKey, setIframeKey] = useState(0);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    // Command waiting for the freshly mounted iframe to load. Cleared once sent so a later
    // load (e.g. Chrome's "Ad removed" error page) does not re-send it.
    const pendingCommandRef = useRef<SimulationType | null>(null);

    const remount = useCallback((type: SimulationType | null) => {
        pendingCommandRef.current = type;
        setActiveType(type);
        setIframeKey((key) => key + 1);
    }, []);

    const startSimulation = useCallback((type: SimulationType) => remount(type), [remount]);
    const resetIframe = useCallback(() => remount(null), [remount]);

    const stopSimulation = useCallback(() => {
        pendingCommandRef.current = null;
        setActiveType(null);
    }, []);

    const onIframeLoad = useCallback(() => {
        const command = pendingCommandRef.current;
        const target = iframeRef.current?.contentWindow;
        if (!command || !target) return;

        pendingCommandRef.current = null;
        target.postMessage({ type: `trigger-${command}` }, window.location.origin);
    }, []);

    // The ad posts 'simulation-complete' when a test ends without being removed.
    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            if (event.origin !== window.location.origin) return;
            if (event.source !== iframeRef.current?.contentWindow) return;
            if (event.data?.type === 'simulation-complete') stopSimulation();
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, [stopSimulation]);

    return {
        activeType,
        isRunning: activeType !== null,
        iframeKey,
        iframeRef,
        startSimulation,
        stopSimulation,
        resetIframe,
        onIframeLoad,
    };
}
