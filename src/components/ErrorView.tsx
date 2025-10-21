import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';


export default function ErrorView({ message, onRetry }: { message: string; onRetry: () => void }) {
return (
<View style={{ padding: 16 }}>
<Text style={{ color: colors.danger, fontWeight: '600' }}>{message}</Text>
<TouchableOpacity onPress={onRetry} style={{ marginTop: 8 }}>
<Text style={{ color: colors.primary }}>Tentar novamente</Text>
</TouchableOpacity>
</View>
);
}