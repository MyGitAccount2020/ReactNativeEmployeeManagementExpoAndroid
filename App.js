import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import EmployeeListScreen from './src/screens/EmployeeListScreen';
import AddEditEmployeeScreen from './src/screens/AddEditEmployeeScreen';
import EmployeeDetailScreen from './src/screens/EmployeeDetailScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="EmployeeList"
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen name="EmployeeList" component={EmployeeListScreen} />
            <Stack.Screen name="AddEditEmployee" component={AddEditEmployeeScreen} />
            <Stack.Screen name="EmployeeDetail" component={EmployeeDetailScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;