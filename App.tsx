import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; 
import Post from './components/Post';
import postData from './post-data.json'
import { FontAwesome6 } from '@expo/vector-icons';

export default function App() {


  return (
    <SafeAreaView style={{gap:10}}>
      <View style={{backgroundColor:"lightgreen", padding:10, borderRadius:8, marginHorizontal:20, flexDirection:"row"}}>
        <FontAwesome6 name="house" size={20} color="Brack"/>
       <Text style={{fontSize:20, fontWeight:"600", alignItems:"center"}}>Instagram</Text>

       <View style={{gap:10,alignItems:"center",marginHorizontal: 150}}>
        
        <FontAwesome6 name="bars" size={22} color="Black"/>
       </View>
        
       </View>
      <FlatList
    
       data={postData}
       keyExtractor={(item) => item.id.toString()}
       renderItem={({item}) => 
       <Post
        username={item.username}
        caption={item.caption}
        image={item.image}
        profile={item.profile}
        />
      }
      contentContainerStyle={{gap:20}}
     />
       
    </SafeAreaView>
  );
}



