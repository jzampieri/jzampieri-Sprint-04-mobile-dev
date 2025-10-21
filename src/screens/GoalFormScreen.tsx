import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { goalSchema, GoalInput } from '../utils/validators';
import { useGoals } from '../hooks/useGoals';


export default function GoalFormScreen() {
const route = useRoute<any>();
const editing = route.params?.edit;
const initial: Partial<GoalInput> = route.params?.initial ?? {};
const id = route.params?.id as string | undefined;


const nav = useNavigation<any>();
const { create, update } = useGoals();


const [title, setTitle] = useState(initial.title || '');
const [amount, setAmount] = useState(String(initial.amount ?? ''));
const [deadline, setDeadline] = useState(initial.deadline || '');


const onSubmit = () => {
const parsed = goalSchema.safeParse({ title, amount: Number(amount), deadline });
if (!parsed.success) {
const msg = parsed.error.issues.map(i => i.message).join('\n');
Alert.alert('Atenção', msg);
return;
}


if (editing && id) {
update.mutate({ id, data: parsed.data }, { onSuccess: () => nav.goBack() });
} else {
create.mutate(parsed.data, { onSuccess: () => nav.goBack() });
}
};


return (
<View style={{ flex: 1, backgroundColor: '#0B1020', padding: 16, gap: 12 }}>
    <TextInput style={{ borderWidth: 1, borderColor: '#1d233b', color: 'white', padding: 12 }} placeholder="Título" placeholderTextColor="#6b7280" value={title} onChangeText={setTitle} />
    <TextInput style={{ borderWidth: 1, borderColor: '#1d233b', color: 'white', padding: 12 }} placeholder="Valor (ex: 500)" placeholderTextColor="#6b7280" keyboardType="numeric" value={amount} onChangeText={setAmount} />
    <TextInput style={{ borderWidth: 1, borderColor: '#1d233b', color: 'white', padding: 12 }} placeholder="Prazo (YYYY-MM-DD)" placeholderTextColor="#6b7280" value={deadline} onChangeText={setDeadline} />
    <Button title={editing ? 'Salvar alterações' : 'Criar meta'} onPress={onSubmit} />
</View>
);
}