import { Button, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useLayoutEffect, useState } from 'react'
import { useNotes } from '../Context/NotesContext'

export default function AddNote({navigation}) {
    const {addNote} = useNotes();

    const [note, setNote] = useState({
        title: '',
        content: ''
    });

    const handleChange = (field,value) => {
        setNote((prev)=>({
            ...prev,
            [field]: value
        }))
    }

    
  return (
    <View style={{flex: 1}}>
      <View style={styles.container}>
        <TextInput style={styles.title} placeholder='Title' value={note.title} onChangeText={(text)=>handleChange('title', text)}/>
        <TextInput style={styles.content} placeholder='Describe Your Note'value={note.content} onChangeText={(text)=>handleChange('content',text)}/>
        <View style={styles.btnContainer}>
          <View></View>
          <Button title='Save' onPress={()=> {addNote(note.title, note.content); navigation.navigate('Home')}} />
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
  btnContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  cancelBtn:{
    backgroundColor: '#f98e8eff',
    padding: 7,
  }
})