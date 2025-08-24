import { NavigationContainer } from '@react-navigation/native';
import { Button, Platform, Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import NoteList from './screens/NoteList';
import { createNativeStackNavigator, createStackNavigator } from '@react-navigation/native-stack';
import AddNote from './screens/AddNote';
import { Provider, useNotes } from './Context/NotesContext';
import Toast from 'react-native-toast-message';
import EditNote from './screens/EditNote';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Home' 
          screenOptions={{
            contentStyle:{backgroundColor: '#E4F1E8'},
            headerStyle:{backgroundColor: '#fff'}
          }}>
          <Stack.Screen 
            name='Home' 
            component={NoteList} 
            options={({navigation}) => ({
              
              title:'MyNotes',
              headerRight:() => (
                <Pressable style={styles.headerBtn} onPress={() => navigation.navigate('NewNote')}>
                  <Text>Add Note</Text>
                </Pressable>
              )
            })}
          />
          <Stack.Screen
            name='NewNote'
            component={AddNote}
            options={({navigation})=>({
              title:'',
              headerLeft: ()=> (
                <Pressable onPress={()=> navigation.goBack()} style={styles.back}>
                  <Text>Back</Text>
                </Pressable>
              ),
              headerStyle:{
                elevation: 10,
              }
            })}
          />
          <Stack.Screen
            name='EditNote'
            component={EditNote}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </Provider>    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E4F1E8',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight:0,
  },
  headerBtn:{
    marginRight:10,
    backgroundColor: 'lightgreen',
    padding: 10,
    paddingHorizontal: 20,
    borderRadius:10
  },
  back:{
    paddingLeft:20,
  }
});
