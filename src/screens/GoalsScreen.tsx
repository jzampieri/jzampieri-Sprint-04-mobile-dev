import React from 'react';
import { View, Button, FlatList, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useGoals } from '../hooks/useGoals';
import GoalCard from '../components/GoalCard';
import EmptyState from '../components/EmptyState';
import ErrorView from '../components/ErrorView';


export default function GoalsScreen() {
const nav = useNavigation<any>();
const { goals, remove } = useGoals();


if (goals.isLoading) return <ActivityIndicator style={{ marginTop: 32 }} />;
if (goals.isError) return <ErrorView message="Não foi possível carregar as metas." onRetry={() => goals.refetch()} />;


return (
    <View style={{ flex: 1, backgroundColor: '#0B1020', padding: 16 }}>
        <Button title="Nova Meta" onPress={() => nav.navigate('NovaMeta')} />
            <FlatList
            data={goals.data}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={<EmptyState title="Sem metas ainda" subtitle="Crie sua primeira meta financeira." />}
            renderItem={({ item }) => (
                <GoalCard
                goal={item}
                onEdit={() => nav.navigate('NovaMeta', { id: item.id, edit: true, initial: item })}
                onDelete={() =>
                Alert.alert('Excluir', 'Deseja excluir esta meta?', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Excluir', style: 'destructive', onPress: () => remove.mutate(item.id) }
                ])
                }
                />
                )}
        />
    </View>
);
}