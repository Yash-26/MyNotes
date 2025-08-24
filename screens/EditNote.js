import { Button, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { useRoute } from '@react-navigation/native'
import { useNotes } from '../Context/NotesContext';

export default function EditNote({navigation}) {
    const route = useRoute();
    const {item} = route.params || {};

    const {updateNote} = useNotes();

    const [title, setTitle] = useState(item.title);
    const [content, setContent] = useState(item.content);
  return (
    <View style={{flex: 1}}>
        <View style={styles.container}>
            <TextInput style={styles.title} value={title} onChangeText={setTitle}/>
        <TextInput style={styles.content} value={content} onChangeText={setContent} />
        <View>
            <View></View>
            <Button title='Save' onPress={()=>{updateNote( item.id, title, content); navigation.navigate('Home')}} />
        </View>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
    backgroundColor: '#fff',
    elevation:15,
    padding: 20,
    margin: 25,
    borderRadius: 20,
    minHeight: 150,
    gap: 10
  },
  title:{
    borderWidth: 1,
    borderRadius: 10,
    padding: 20
  },
  content:{
    borderWidth: 1,
    borderRadius: 10,
    minHeight: 200,
    textAlignVertical: 'top',
    padding: 20,
    paddingTop: 30
  },
})