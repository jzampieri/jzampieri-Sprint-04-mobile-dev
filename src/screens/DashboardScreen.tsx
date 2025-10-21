import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../theme/colors';


export default function DashboardScreen() {
return (
<View style={{ flex: 1, backgroundColor: '#0B1020', padding: 16 }}>
    <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>Valoriza — Dashboard</Text>
    <Text style={{ color: colors.subtext, marginTop: 8 }}>Acompanhe suas metas, transações e alertas comportamentais.</Text>
</View>
);
}