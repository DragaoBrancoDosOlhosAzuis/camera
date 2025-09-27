import React, { useState, useEffect, useRef } from 'react';
// Importação dos componenentes react native que serão usado na tela
import {Button, StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native'
// Importação do Expo-Câmera
import {CameraView, useCameraPermissions} from "expo-camera";

function CameraComponent(){
    const [facing, setFacing] = useState('back');

    const [permission, requestPermission] = useCameraPermissions();

    const [capturedPhoto, setCapturedPhoto] = useState(null);

    const cameraRef = useRef(null);
    
    useEffect(() => {
        requestPermission();
},[])

if (!permission) { return <View />;}

if (!permission.granted){
    return (
        <View style={styles.container}>
            <Text style={{textAlign:'center'}}> Preciso de sua permissão para rodar</Text>
            <Button onPress={requestPermission} title="Conceder Permissão!"/>
        </View>
    );
}

function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
}

async function takePicture() {
    if (cameraRef.current) {
        const photo = await cameraRef.current.takePictureAsync();
        setCapturedPhoto(photo);

        console.log(photo.uri);
    }
}

if (capturedPhoto) {
    return (
        <View style={styles.container}>
            <View style={styles.tirar_outra}>
                <Button title="Tirar outra foto" onPress={() => setCapturedPhoto(null)}/>
            </View>
            <Image source={{ uri:capturedPhoto.uri}} styles={styles.preview}/>
        </View>
    );
}

return (
    <View>
        <CameraView facing={facing} ref={cameraRef} style={styles.camera}>
            <View style={styles.buttonContainer}>
            <TouchableOpacity style ={styles.button} onPress={toggleCameraFacing}>
                <Text>Virar Câmera</Text>
            </TouchableOpacity>
            <TouchableOpacity style ={styles.button} onPress={takePicture}>
                <Text style={styles.text}>Tirar Foto</Text>
            </TouchableOpacity>
            </View>
        </CameraView>
              </View>
);  
}export default CameraComponent;
const styles = StyleSheet.create({
    tirar_outra: {marginTop: 50}, 
    container: { 
        flex: 1, 
        justifyContent: 'center' }, 
    camera: {flex: 1}, 
    button: {
        flex: 1, 
        alignSelf: 'flex-end', 
        alignItems: 'center' },
    buttonContainer: {
        flex: 1,
        flexDirection: 'row', 
        backgroundColor: 'transparent',
        margin: 64},
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white' },
    preview: {
        flex: 1,
        resizeMode: 'contain' }
});