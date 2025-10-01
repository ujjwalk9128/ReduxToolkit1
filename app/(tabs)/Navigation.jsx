import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Product from "./Product";
import CreatePost from "./CreatePost";
import Details from "./Details";

//import ProfileSummary from "./ProfileSummary";

const Stack = createNativeStackNavigator();

const Navigation = () => {

    return (

        <NavigationContainer>

            <Stack.Navigator initialRouteName="SplashScreen">

                <Stack.Screen name="Dashboard" component={Dashboard} />
                <Stack.Screen name="Product" component={Product} />
                <Stack.Screen name="CreatePost" component={CreatePost}/>
                <Stack.Screen name="Details" component={Details}/>
            </Stack.Navigator>

        </NavigationContainer>

    )

}

export default Navigation;