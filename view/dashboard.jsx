import {View } from "react-native";

import { styleApp } from "../styles/App.styles";

import {  createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Home } from "./home";
import { ImageBackground } from "react-native";
import background from "../assets/background.jpg";
import { Navbar } from "../components/Navbar/Navbar";
import { Favoris } from "./favoris";



export function Dashboard(){
   
    const Tab = createBottomTabNavigator();
    return(
    <ImageBackground source={background} style={[styleApp.imageBack]} imageStyle={{opacity:0.4}}>

            
                <Tab.Navigator initialRouteName="home" 
                screenOptions={{headerShown:false,animation:'fade'}}
                tabBar={(props)=> <Navbar{...props}/>}
                >
                <Tab.Screen name="home" component={Home}></Tab.Screen>
                
                <Tab.Screen name="favoris" component={Favoris}></Tab.Screen>
                <Tab.Screen name="profil" component={Home}></Tab.Screen>
                </Tab.Navigator>
           
           
        
        </ImageBackground>
    )

}