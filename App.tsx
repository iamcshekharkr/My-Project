import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/Screen/Home';
import Search from './src/Screen/Search';
import reels from './src/Screen/reels';
import Add from './src/Screen/Add';
import Profile from './src/Screen/Profile';
import { Ionicons } from '@react-native-vector-icons/ionicons';


//const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
function Stacknavigator() {
  return (
    <Tab.Navigator
      initialRouteName='home'
      screenOptions={{
        tabBarActiveTintColor: 'purple',
        tabBarInactiveTintColor: 'black',
        tabBarLabelStyle: {
          fontSize: 18
        },
        tabBarStyle: {
          height: "10%"
        }
      }
      }>
      <Tab.Screen name='home' component={Home} options={{
        headerShown: false,
        tabBarIcon: ({ size, color }) =>(
         <Ionicons name ="home" color={color} size={size} />)
      }}
      />
      <Tab.Screen name='search' component={Search}  options={{
        tabBarIcon:({size,color})=>(
    <Ionicons name="search" color={color} size={24} />
        ),
        headerShown:false
      }}
       />
      <Tab.Screen name='add' component={Add} options={{
        tabBarIcon:({ size, color})=>(
              <Ionicons name="add" color={color} size={30} />

        )
      }} />
      <Tab.Screen name='Reels' component={reels} 
      options={{
        tabBarIcon:({size, color}) =>(
              <Ionicons name="heart" color={color} size={24} />

        )
      }}
      />
      <Tab.Screen name='profile' component={Profile} options={{
        tabBarIcon:({size,color}) =>(
              <Ionicons name="person-sharp" color={color} size={24} />

        )
      }} />
    </Tab.Navigator>

  )
}

const App = () => {
  return (
    <NavigationContainer>
      <Stacknavigator />
    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})