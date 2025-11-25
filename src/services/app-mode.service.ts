import { signal, computed } from "@preact/signals-react";

// 1. Define Valid Modes
export type AppMode = 'prod' | 'test' | 'dev';

// 2. The Global Signals
const _appMode = signal<AppMode>('prod');

// 3. Actions
export const setAppMode = (mode: AppMode) => {
    // Optional: Add logging or persistence (localStorage) here
    console.log(`[System] Mode switched to: ${mode}`);
    _appMode.value = mode;
};

// 4. The Hook for React Components
// Use this in your Facade/Container components
export const useAppMode = () => {
    // Returns read-only boolean flags for convenience
    return {
        current: _appMode.value,
        isProduction: _appMode.value === 'prod',
        isTest: _appMode.value === 'test',
        isDemo: _appMode.value === 'dev',
    };
};

// Export raw signal for non-React files (Services)
export const appModeSignal = _appMode;