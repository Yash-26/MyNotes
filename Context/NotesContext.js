import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ToastAndroid } from "react-native";
import Toast from "react-native-toast-message";


const NotesContext = createContext();

export const Provider = ({children}) => {
    const [notes, setNotes] = useState([]);
    const [loaded, setLoaded] = useState(false);
    
    useEffect(()=>{
        const fetchNotes = async() => {
            try{
                const NotesData = await AsyncStorage.getItem('MyNotes');
                if(NotesData) setNotes(JSON.parse(NotesData));
            }catch(e){
                console.log('Failed to fetch Notes', e);
            }
        }

        fetchNotes();
    },[]);

    useEffect(()=>{
        const updateStorage = async() =>{
            try{
                await AsyncStorage.setItem('MyNotes',JSON.stringify(notes));
            }catch(e){
                console.log('Error saving Update');
            }
        }
        updateStorage();
    },[notes])

    const addNote = async(title,content) => {
        if(title!=''){
            try{
            const newNote = {
               id: Date.now().toString(),
               title: title?.trim() || 'Untitled',
               content: content?.trim()
            }
            const NewNotes = [...notes,newNote];
            setNotes(NewNotes);

            await AsyncStorage.setItem('MyNotes',JSON.stringify(NewNotes))
            }catch(e){
                console.log('Error Adding New Note')
            }
        }else{
            Toast.show({
                type: 'info',
                text1: 'Title is empty',
                text1Style: {
                    fontSize: 15,
                }
            })
        }
    }

    const updateNote = async(id, title, content) => {
        try{
            const updatedNotes = notes.map(note => 
                note.id == id ? {...note, title: title?.trim()|| 'untitled', content: content.trim()} : note
            )
            setNotes(updatedNotes);
            await AsyncStorage.setItem('MyNotes',JSON.stringify(updatedNotes));
        }catch(e){
            console.warn('Error Updating Note');
        }
    }

    const delNote = async(id) => {
        const updatedNotes = notes.filter((note)=>note.id!==id);
        setNotes(updatedNotes);
    }

    const value = useMemo(()=> ({notes, addNote, updateNote, delNote}),[notes]);

    return(
        <NotesContext.Provider value={value}>
            {children}
        </NotesContext.Provider>
    )
}

export const useNotes =() => useContext(NotesContext);