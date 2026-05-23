import React from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Principal() {
    const nav = useNavigation();

    
    const imagem = require('../img/tecnologia.jpg');

    function proximaTela() {
        nav.navigate("Tela01");
    }

    return (
        <View style={estilos.fundo}>
            <Text style={estilos.subtitulo}>Desafio de navegação</Text>
            <Text style={estilos.titulo}>TECNOLOGIA DA INFORMAÇÃO</Text>
            <Image source={imagem} style={estilos.imagem} />
            <Text style={estilos.descricao}>
                Você está pronto para dominar as principais tendências do mercado de tecnologia?
            </Text>
            <Button
                title="SAIBA MAIS"
                onPress={proximaTela}
            />
            <Text style={estilos.rodape}>VINICIUS GABRIEL E VINICIUS SILVA</Text>
        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#a78989',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    subtitulo: {
        fontSize: 18,
        color: '#555',
        marginBottom: 10,
    },
    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#000000',  
        textAlign: 'center',
        marginBottom: 20,
    },
    descricao: {
        fontSize: 18,
        color: '#333',
        textAlign: 'center',
        marginBottom: 30,
    },
    rodape: {
        fontSize: 20,
        color: '#000000', 
        fontWeight: 'bold',
        marginTop: 30,
    },
    imagem: {
        width: 150,
        height: 160,
        resizeMode: 'cover',
        borderRadius: 100,
        marginBottom: 20,
    },
});

export default Principal;