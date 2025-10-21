import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createDoc, deleteDocById, listDocs, updateDocById } from '../services/firestore';
import { GoalInput } from '../utils/validators';


export type Goal = GoalInput & { id: string };


const PATH = 'goals';


export function useGoals() {
const qc = useQueryClient();


const goals = useQuery({
    queryKey: [PATH],
    queryFn: () => listDocs<Goal>('goals'),
    staleTime: 1000 * 60 * 2,
    retry: 2
});


const create = useMutation({
    mutationFn: (data: GoalInput) => createDoc<GoalInput>(PATH, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: [PATH] })
});


const update = useMutation({
mutationFn: ({ id, data }: { id: string; data: Partial<GoalInput> }) =>
updateDocById<GoalInput>(PATH, id, data),
onSuccess: () => qc.invalidateQueries({ queryKey: [PATH] })
});


const remove = useMutation({
mutationFn: (id: string) => deleteDocById(PATH, id),
onSuccess: () => qc.invalidateQueries({ queryKey: [PATH] })
});


return { goals, create, update, remove };
}