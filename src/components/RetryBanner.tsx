import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';


export default function RetryBanner({ onPress }: { onPress: () => void }) {
return (
<View style={{ padding: 10, backgroundColor: '#1d233b' }}>
<Text style={{ color: colors.subtext }}>Conexão instável. Algumas ações podem falhar.</Text>
<TouchableOpacity onPress={onPress}>
<Text style={{ color: colors.primary, marginTop: 4 }}>Tentar novamente</Text>
</TouchableOpacity>
</View>
);
}