import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../theme/colors';


export default function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
return (
<View style={{ padding: 24, alignItems: 'center' }}>
<Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>{title}</Text>
{subtitle ? (
<Text style={{ color: colors.subtext, marginTop: 6, textAlign: 'center' }}>{subtitle}</Text>
) : null}
</View>
);
}