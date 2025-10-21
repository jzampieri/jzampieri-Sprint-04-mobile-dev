import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


import DashboardScreen from '../screens/DashboardScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import GoalsScreen from '../screens/GoalsScreen';
import GoalFormScreen from '../screens/GoalFormScreen';
import AlertsScreen from '../screens/AlertsScreen';
import EducationScreen from '../screens/EducationScreen';


const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();


function TabsNav() {
return (
<Tabs.Navigator screenOptions={{ headerShown: false }}>
<Tabs.Screen name="Dashboard" component={DashboardScreen} />
<Tabs.Screen name="Transações" component={TransactionsScreen} />
<Tabs.Screen name="Metas" component={GoalsScreen} />
<Tabs.Screen name="Alertas" component={AlertsScreen} />
<Tabs.Screen name="Educação" component={EducationScreen} />
</Tabs.Navigator>
);
}


export default function Routes() {
return (
<NavigationContainer theme={DefaultTheme}>
<Stack.Navigator>
<Stack.Screen name="Home" component={TabsNav} options={{ headerShown: false }} />
<Stack.Screen name="NovaMeta" component={GoalFormScreen} options={{ title: 'Nova Meta' }} />
</Stack.Navigator>
</NavigationContainer>
);
}