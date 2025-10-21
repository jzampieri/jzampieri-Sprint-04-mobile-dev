import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createDoc, deleteDocById, listDocs } from '../services/firestore';


export type RiskAlert = {
id: string;
level: 'low' | 'medium' | 'high';
message: string;
createdAt?: any;
};


const PATH = 'alerts';


export function useAlerts() {
const qc = useQueryClient();


const alerts = useQuery({
queryKey: [PATH],
queryFn: () => listDocs<RiskAlert>(PATH, { order: 'createdAt', desc: true }),
retry: 2
});


const create = useMutation({
mutationFn: (data: Omit<RiskAlert, 'id'>) => createDoc(PATH, data),
onSuccess: () => qc.invalidateQueries({ queryKey: [PATH] })
});


const remove = useMutation({
mutationFn: (id: string) => deleteDocById(PATH, id),
onSuccess: () => qc.invalidateQueries({ queryKey: [PATH] })
});


return { alerts, create, remove };
}