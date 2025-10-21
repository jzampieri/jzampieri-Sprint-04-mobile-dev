import { useQuery } from '@tanstack/react-query';
import { listDocs } from '../services/firestore';


export type Transaction = {
id: string;
date: string;
description: string;
amount: number;
category: string;
};


export function useTransactions() {
return useQuery({
queryKey: ['transactions'],
queryFn: () => listDocs<Transaction>('transactions', { order: 'date', desc: true }),
retry: 2,
staleTime: 60_000
});
}