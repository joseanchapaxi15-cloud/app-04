import { createStackNavigator} from '@react-navigation/stack';
import {  createDrawerNavigator} from '@react-navigation/drawer';
import WelcomeScreen from '../screens/WelcomeScreen';
import ListaScreen from '../screens/ListaScreen';
import ListaSection from '../screens/ListaSection';
import { NavigationContainer } from '@react-navigation/native';

const Strak = createStackNavigator()
const Drawer = createDrawerNavigator()

//STRAK

function MyStack(){
    return(
        <Strak.Navigator>
            <Strak.Screen name ='Welcome' component={WelcomeScreen}/>
            <Strak.Screen name ='Drawer' component={MyDrawer}/>
        </Strak.Navigator>
    )
}

//DRAWER

function MyDrawer(){
return(
<Drawer.Navigator>
    <Drawer.Screen name = 'Lista' component={ListaScreen}/>
    <Drawer.Screen name = 'Seccion' component={ListaSection}/>
</Drawer.Navigator>

)

}

export function MainNavegador(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}