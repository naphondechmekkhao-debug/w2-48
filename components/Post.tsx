import { View, Text, Image, TouchableOpacity } from "react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"

type PostProps = {
    username : string,
    caption : string,
    image? : string,
    profile : string
}

export default function Post({username, caption, image, profile}:PostProps) {

   const [like, setLike] = useState(0)
   const [comment, setComment] = useState(0)
   const [paperplane, setPaperPlane] = useState(0)

  return(
    <View style={{backgroundColor:"lightgreen", padding:15, borderRadius:8, marginHorizontal:20}}>
        <View style={{flexDirection: "row", alignItems: "center", gap: 15}}>
        {
            image && <Image source={{uri: profile}} style={{width:50, height:50 ,borderRadius:30}}/>
        }
        <Text style={{fontSize:18, fontWeight:"600", }}>{username}</Text>
        </View>
        <Text>{caption}</Text>
        {
            image && <Image source={{uri: image}} style={{width:"100%", height:200}}/>
        }
          
            <TouchableOpacity onPress={() => setLike(like + 1) } style={{gap : 10, top : 5, flexDirection:"row",alignItems:"center"}}>
                
             <FontAwesome6 name="heart" size={16} color="gray" /><Text>{like}</Text>
             <Text><FontAwesome6 onPress={() => setComment(comment +1)} name="comment" size="16" color="gray"/></Text>
                <Text>{comment}</Text>
             <Text><FontAwesome6 onPress={() => setPaperPlane(paperplane +1)} name="paper-plane" size="16" color="gray"/></Text>
                 <Text>{paperplane}</Text>
          </TouchableOpacity>
            
       </View>
  )
}