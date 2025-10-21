import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../theme/colors';


export default function EducationScreen() {
return (
<View style={{ flex: 1, backgroundColor: '#0B1020', padding: 16 }}>
    <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>Educação Financeira</Text>
    <Text style={{ color: colors.subtext, marginTop: 8 }}>
    Para avaliação, você pode listar conteúdos da coleção `education` e permitir favoritar em `bookmarks`.
    </Text>
</View>
);
}