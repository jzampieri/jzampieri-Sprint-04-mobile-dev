import React from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useTransactions } from '../hooks/useTransactions';
import { colors } from '../theme/colors';
import ErrorView from '../components/ErrorView';
import { currencyBRL } from '../utils/formatters';


export default function TransactionsScreen() {
const { data, isLoading, isError, refetch } = useTransactions();


if (isLoading) return <ActivityIndicator style={{ marginTop: 32 }} />;
if (isError) return <ErrorView message="Falha ao obter transações." onRetry={() => refetch()} />;


return (
<View style={{ flex: 1, backgroundColor: '#0B1020', padding: 16 }}>
<FlatList
data={data}
keyExtractor={(i) => i.id}
renderItem={({ item }) => (
<View style={{ paddingVertical: 12, borderBottomWidth: 1, borderColor: '#1d233b' }}>
<Text style={{ color: colors.text }}>
{new Date(item.date).toLocaleDateString()} — {item.description}
</Text>
<Text style={{ color: colors.subtext }}>
{item.category} — {currencyBRL(item.amount)}
</Text>
</View>
)}
/>
</View>
);
}