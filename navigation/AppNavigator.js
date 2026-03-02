import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from '../screens/HomeScreen';
import Counter from '../screens/counter';
import ExampleEvent from '../screens/ExampleEvent';
import AboutMeScreen from '../screens/AboutMeScreen';
import FoodFavScreen from '../screens/FoodFavScreen';
import MoviesFavScreen from '../screens/MoviesFavScreen';



const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator initialRouteName='Home'>
            <Stack.Screen name="Home" 
            component={HomeScreen}
            options={{title:'Inicio'}} />   

            <Stack.Screen
            name="ExampleEvent"
            component={ExampleEvent}
            options={{title:'Evento'}}
            />
            
            <Stack.Screen
            name="Counter"
            component={Counter}
            options={{title:'Contador'}}
            />
            
            <Stack.Screen
            name="AboutMe"
            component={AboutMeScreen}
            options={{title:'Acerca de mí'}}
            />
            
            <Stack.Screen
            name="FoodFav"
            component={FoodFavScreen}
            options={{title:'Comidas favoritas'}}
            />
            
            <Stack.Screen
            name="MoviesFav"
            component={MoviesFavScreen}
            options={{title:'Películas favoritas'}}
            />
        
        </Stack.Navigator>

        
    );
}