import { z } from 'zod';


export const goalSchema = z.object({
    title: z.string().min(3, 'Título deve ter ao menos 3 caracteres'),
    amount: z.number().positive('Valor deve ser positivo'),
    deadline: z.string().min(10, 'Informe uma data válida (YYYY-MM-DD)')
});


export type GoalInput = z.infer<typeof goalSchema>;