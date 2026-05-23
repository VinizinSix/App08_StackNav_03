import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela01() {
    const nav = useNavigation();

    
    const imagem = require('../img/tecnologia1.jpg');

    function proximaTela() {
        nav.navigate("Tela02");
    }

    function telaAnterior() {
        nav.goBack();
    }

    return (
        <View style={estilos.fundo}>

            <ScrollView style={estilos.corpo}>
                <Text style={estilos.titulo}>O que é Tecnologia da Informação?</Text>
                <Image source={imagem} style={estilos.imagem} />

                <Text style={estilos.texto}>
                    A Tecnologia da Informação (TI) é o conjunto de todas as atividades e soluções 
                    providas por recursos de computação que visam a produção, o armazenamento, 
                    a transmissão, o acesso, a segurança e o uso de informações.
                </Text>

                <Text style={estilos.subtitulo}>Por que é tão importante?</Text>
                <Text style={estilos.texto}>
                    • Move a transformação digital de empresas globais.{'\n'}
                    • Setores essenciais como saúde e finanças dependem de sistemas.{'\n'}
                    • A demanda por profissionais qualificados cresce exponencialmente.{'\n'}
                    • É a base para inovações como Inteligência Artificial e Cloud Computing.
                </Text>

                <Text style={estilos.subtitulo}>Situação no Mercado</Text>
                <Text style={estilos.texto}>
                    O ecossistema de tecnologia enfrenta um grande desafio: o deficit de talentos. 
                    Ao mesmo tempo que milhares de novas vagas são criadas mensalmente em áreas 
                    como Desenvolvimento de Software, DevOps e Ciência de Dados, faltam profissionais 
                    capacitados para preencher esses postos, tornando o aprendizado contínuo um 
                    fator crítico de sucesso.
                </Text>

                <Text style={estilos.destaque}>
                    Qualquer pessoa com lógica e dedicação pode iniciar na área de tecnologia!
                </Text>
            </ScrollView>

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={telaAnterior} />
                <Button title="PROXIMO" onPress={proximaTela} />
            </View>

        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#968989',
    },
    corpo: {
        flex: 1,
        padding: 20,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: 20,
        marginTop: 10,
    },
    subtitulo: {
        fontSize: 20,
        color: '#ff6b6b', 
        marginTop: 18,
        marginBottom: 8,
        fontWeight: 'bold',
    },
    texto: {
        fontSize: 16,
        color: 'white',
        lineHeight: 26,
        textAlign: 'justify',
    },
    destaque: {
        fontSize: 18,
        color: '#744141', 
        textAlign: 'center',
        marginVertical: 20,
        fontWeight: 'bold',
    },
    botoes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 20,
        backgroundColor: '#1a0000',
    },
    imagem: {
        width: 150,
        height: 180,
        resizeMode: 'cover',
        borderRadius: 8,
        marginBottom: 12,
        alignSelf: 'center',
    },
});

export default Tela01;