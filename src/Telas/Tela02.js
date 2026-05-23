import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela02() {
    const nav = useNavigation();

    
    const imagem = require('../img/tecnologia2.jpg');

    function proximaTela() {
        nav.navigate("Tela03");
    }

    function telaAnterior() {
        nav.goBack();
    }

    return (
        <View style={estilos.fundo}>

            <ScrollView style={estilos.corpo}>
                <Text style={estilos.titulo}>Como Iniciar em Dev?</Text>
                <Image source={imagem} style={estilos.imagem} />

                <Text style={estilos.texto}>
                    Para ingressar na área de desenvolvimento de software, é fundamental construir 
                    uma base sólida seguindo os padrões e metodologias consolidadas pelo mercado de 
                    tecnologia atual.
                </Text>

                <Text style={estilos.subtitulo}>Requisitos Básicos</Text>
                <Text style={estilos.texto}>
                    • Compreender Lógica de Programação e Algoritmos (independente da linguagem).{'\n'}
                    • Dominar Estruturas de Dados básicas (vetores, matrizes, objetos).{'\n'}
                    • Ter noções básicas de versionamento de código com Git e GitHub.{'\n'}
                    • Desenvolver a habilidade de ler e interpretar documentações técnicas.{'\n'}
                    • Ter paciência e persistência para resolver bugs diariamente.
                </Text>

                <Text style={estilos.subtitulo}>Ciclos de Aprendizado</Text>
                <Text style={estilos.texto}>
                    • Teoria e Conceitos: dedique até 30% do seu tempo estudando a base.{'\n'}
                    • Prática Direta: dedique pelo menos 70% do tempo construindo projetos reais.{'\n'}
                    • O ciclo ideal consiste em codificar pequenos projetos, errar no console, 
                    corrigir a lógica e refatorar o código para fixar o conhecimento.
                </Text>

                <Text style={estilos.subtitulo}>Erros que Impedem a Evolução</Text>
                <Text style={estilos.texto}>
                    • Pular etapas essenciais (tentar aprender frameworks sem saber a base).{'\n'}
                    • Apenas copiar códigos de tutoriais sem entender a lógica aplicada.{'\n'}
                    • Não documentar ou não versionar seus repositórios no GitHub.{'\n'}
                    • Desistir no primeiro erro complexo exibido pelo compilador.{'\n'}
                    • Deixar de lado o estudo sobre Banco de Dados e APIs.
                </Text>

                <Text style={estilos.destaque}>
                    A prática leva à consistência! Codificar um pouco todos os dias gera resultados extraordinários.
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
        backgroundColor: '#948282', 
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
        color: '#40804e', 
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
        color: '#46aa5b', 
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

export default Tela02;