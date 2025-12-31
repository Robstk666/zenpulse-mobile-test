import React, { createContext, useContext, useState } from 'react';

interface SubscriptionContextType {
    isPremium: boolean;
    setPremium: (status: boolean) => void;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
    isPremium: false,
    setPremium: () => { },
});

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
    const [isPremium, setPremium] = useState(false);

    return (
        <SubscriptionContext.Provider value={{ isPremium, setPremium }}>
            {children}
        </SubscriptionContext.Provider>
    );
}

export const useSubscription = () => useContext(SubscriptionContext);
