import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { RiskAlert } from '../hooks/useAlerts';


const levelColor: Record<RiskAlert['level'], string> = {
low: '#52D273',
medium: '#FFD166',
high: '#EF476F'
};


export default function AlertCard({ alert, onDelete }: {
alert: RiskAlert; onDelete: () => void;
}) {
return (
<View style={{ paddingVertical: 12, borderBottomWidth: 1, borderColor: '#1d233b' }}>
<Text style={{ color: levelColor[alert.level], fontWeight: '700' }}>[{alert.level.toUpperCase()}]</Text>
<Text style={{ color: colors.text, marginTop: 6 }}>{alert.message}</Text>
<TouchableOpacity onPress={onDelete} style={{ marginTop: 8 }}>
<Text style={{ color: colors.danger }}>Excluir</Text>
</TouchableOpacity>
</View>
);
}