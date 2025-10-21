import React, { useEffect } from 'react';
import { AppState } from 'react-native';
import { QueryClient, QueryClientProvider, focusManager } from '@tanstack/react-query';
import Routes from './src/routes';


const queryClient = new QueryClient({
defaultOptions: {
queries: {
retry: (failureCount, error: any) => (error?.message?.includes('permission') ? false : failureCount < 2),
refetchOnReconnect: true,
refetchOnWindowFocus: true
}
}
});


export default function App() {
useEffect(() => {
const sub = AppState.addEventListener('change', state => {
focusManager.setFocused(state === 'active');
});
return () => sub.remove();
}, []);


return (
<QueryClientProvider client={queryClient}>
    <Routes />
</QueryClientProvider>
);
}