import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { currencyBRL } from '../utils/formatters';
import { Goal } from '../hooks/useGoals';


export default function GoalCard({ goal, onEdit, onDelete }: {
goal: Goal; onEdit: () => void; onDelete: () => void;
}) {
return (
<View style={{ paddingVertical: 12, borderBottomWidth: 1, borderColor: '#1d233b' }}>
<Text style={{ color: colors.text, fontWeight: '600' }}>{goal.title}</Text>
<Text style={{ color: colors.subtext, marginTop: 4 }}>{currencyBRL(goal.amount)} • até {goal.deadline}</Text>
<View style={{ flexDirection: 'row', gap: 24, marginTop: 8 }}>
<TouchableOpacity onPress={onEdit}><Text style={{ color: colors.primary }}>Editar</Text></TouchableOpacity>
<TouchableOpacity onPress={onDelete}><Text style={{ color: colors.danger }}>Excluir</Text></TouchableOpacity>
</View>
</View>
);
}