import React, {useState} from 'react';
import {View, Text, TextInput, Button, Alert, Image, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    labelText: {fontSize: 24, fontWeight: 'bold', color: 'white'},
    inputText: {borderWidth: 1, borderColor: 'white', fontSize: 20, color: 'white'},
});

const Login = ({navigation}) => {
    const [email, setEmail] = useState('');
    const [pw, setPw] = useState('');

    return (
        <View style={{flex:1}}>
            <Image source={{uri: 'https://www.mordeo.org/files/uploads/2017/11/Green-Starry-Night-Sky-And-River-HD-Mobile-Wallpaper.jpg'}} style={{position: 'absolute', width: '100%', height: '100%'}}/>
            <Text style={styles.labelText}>Email:</Text>
            <TextInput style={styles.inputText} onChangeText={(text) => setEmail(text)}/>
            <Text style={styles.labelText}>Password:</Text>
            <TextInput style={styles.inputText} onChangeText={(text) => setPw(text)}/>
            <Button title='LOG IN'
                    onPress={()=>{
                        const correctEmail = 'student@rp.edu.sg';
                        const correctPassword = '123';
                        if (email === "24022834@myrp.edu.sg") {
                            if (pw === "24022834") {
                                navigation.navigate("Home");
                            }
                            else {
                                Alert.alert('Error! Wrong Password!');
                            }
                        }
                        else {
                            Alert.alert('Error! Wrong Email!');
                        }
                    }}
            />
        </View>
    );
};

export default Login;