import React from 'react';
import { View, Button, FlatList, Alert, ActivityIndicator } from 'react-native';
import { useAlerts } from '../hooks/useAlerts';
import AlertCard from '../components/AlertCard';
import ErrorView from '../components/ErrorView';


export default function AlertsScreen() {
const { alerts, create, remove } = useAlerts();


const simulateHighRisk = () => {
create.mutate({ level: 'high', message: 'Padrão de gasto impulsivo detectado em “Entretenimento”.' });
};


if (alerts.isLoading) return <ActivityIndicator style={{ marginTop: 32 }} />;
if (alerts.isError) return <ErrorView message="Erro ao carregar alertas." onRetry={() => alerts.refetch()} />;


return (
<View style={{ flex: 1, backgroundColor: '#0B1020', padding: 16, gap: 12 }}>
    <Button title="Simular alerta de alto risco" onPress={simulateHighRisk} />
        <FlatList
        data={alerts.data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
        <AlertCard alert={item} onDelete={() =>
        Alert.alert('Remover', 'Excluir alerta?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => remove.mutate(item.id) }
        ])
        }/>
        )}
    />
</View>
);
}