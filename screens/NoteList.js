import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNotes } from '../Context/NotesContext'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';

export default function NoteList({navigation}) {

    const {notes, delNote} = useNotes();

  return (
    <View>
      <FlatList
        data={notes}
        keyExtractor={(item)=>item.id.toString()}
        renderItem={({item})=>(
            <View style={styles.noteCard}>
                <View style={{gap: 20}}>
                  <Text style={{fontWeight: 'bold', fontSize: 25}}>{item.title}</Text>
                  <Text>{item.content}</Text>
                </View>
                <View style={styles.icons}>
                  <Pressable onPress={()=>navigation.navigate('EditNote',{item})}>
                    <Feather name="edit" color="#000" size={23} />
                  </Pressable>
                  <FontAwesome name='trash' size={23} onPress={()=> delNote(item.id)}/>
                </View>
            </View>
        )} 
      />
    </View>
  )
}

const styles = StyleSheet.create({
  noteCard:{
    backgroundColor: '#fff',
    elevation:15,
    padding: 20,
    margin: 25,
    borderRadius: 20,
    minHeight: 150,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  noteContent:{
    gap: 40
  },
  icons:{
    flexDirection: 'row',
    gap: 20
  }
})