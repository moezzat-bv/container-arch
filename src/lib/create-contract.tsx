// infrastructure/createContract.tsx
import React, { createContext, useContext, useMemo, useEffect, useRef } from 'react';
import { createHooks, Hookable } from 'hookable';

// Type helper: Events must be a map of string -> function
type EventMap = Record<string, (...args: any[]) => any>;

export function createContract<
    DataShape extends object,
    EventShape extends EventMap
>(name: string) {

    // --- 1. The Types ---
    type ContractContext = DataShape & {
        _bus: Hookable<EventShape>; // Hidden internal bus
        emit: EventShape;           // Clean API for the Component
    };

    // --- 2. The Context ---
    const Context = createContext<ContractContext | null>(null);
    Context.displayName = `${name}Contract`;

    // --- 3. The Component Hook (Blind Side) ---
    const useContract = () => {
        const ctx = useContext(Context);
        if (!ctx) throw new Error(`[${name}] Missing Connector! Wrap in <${name}Connector>`);

        // We return the Data + the 'emit' object. 
        // We hide the raw '_bus' so the component doesn't mess with it.
        return ctx;
    };

    // --- 4. The Connector Hook (Smart Side) - THE NEW PART ---
    // This hook is strictly typed to EventShape. No generics needed when using it!
    const useEvents = (handlers: Partial<EventShape>): Hookable<EventShape> => {
        // A. Create the bus once
        const bus = useMemo(() => createHooks<EventShape>(), []);

        // B. Ref pattern to ensure latest closures without re-binding
        const handlersRef = useRef(handlers);
        handlersRef.current = handlers;

        // C. Bind listeners once
        useEffect(() => {
            const keys = Object.keys(handlersRef.current);
            const unregisters = keys.map(key =>
                bus.hook(key as any, ((...args: any[]) => {
                    const fn = handlersRef.current[key as keyof EventShape];
                    if (fn) return (fn as Function)(...args);
                }) as any)
            );
            return () => unregisters.forEach(u => u());
        }, [bus]);

        return bus;
    };

    // --- 5. The Provider (Wire it all together) ---
    const Provider = ({
        data,
        events, // The bus returned from useEvents
        children
    }: {
        data: DataShape,
        events: Hookable<EventShape>,
        children: React.ReactNode
    }) => {

        // Create the 'emit' proxy. 
        // This allows the component to call emit.submit(data) instead of callHook('submit', data)
        const emitProxy = useMemo(() => {
            return new Proxy({} as EventShape, {
                get: (_, prop) => (...args: any[]) => events.callHook(prop as any, ...(args as any))
            });
        }, [events]);

        const value = { ...data, _bus: events, emit: emitProxy };

        return <Context.Provider value={value}>{children}</Context.Provider>;
    };

    return { useContract, useEvents, Provider };
}