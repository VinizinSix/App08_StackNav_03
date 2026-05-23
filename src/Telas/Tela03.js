import React from 'react';
import { View, Text, ScrollView, Button, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela03() {
    const nav = useNavigation();
    
    
    const imagem = require('../img/tecnologia3.jpg');
    
    function telaAnterior() {
        nav.goBack();
    }

    return (
        <View style={estilos.fundo}>

            <ScrollView style={estilos.corpo}>
                
                <Text style={estilos.titulo}>Onde e Como Estudar?</Text>
                <Image source={imagem} style={estilos.imagem} />
                
                <Text style={estilos.texto}>
                    Qualquer plataforma de ensino, repositório open-source ou documentação oficial 
                    pode ser o ponto de partida. No ecossistema de tecnologia, existem centenas de 
                    plataformas de capacitação acessíveis de qualquer lugar do mundo.
                </Text>

                <Text style={estilos.subtitulo}>Como Funciona a Trilha de Estudo?</Text>
                <Text style={estilos.texto}>
                    • Escolha de uma trilha (Frontend, Backend, Mobile ou DevOps).{'\n'}
                    • Estudo focado na sintaxe e conceitos estruturais da linguagem.{'\n'}
                    • Desenvolvimento de projetos práticos para o portfólio (mão no código).{'\n'}
                    • Code Review e testes para garantir as boas práticas.{'\n'}
                    • Publicação e deploy da aplicação para o mundo real.
                </Text>

                <Text style={estilos.subtitulo}>Grandes Referências e Plataformas</Text>
                <Text style={estilos.texto}>
                    • GitHub (Repositório e Portfólio){'\n'}
                    • Stack Overflow (Comunidade de Suporte){'\n'}
                    • MDN Web Docs (Documentação Web){'\n'}
                    • Coursera & edX (Cursos Acadêmicos){'\n'}
                    • DIO (Bootcamps Avançados){'\n'}
                    • Alura (Formações em Tecnologia){'\n'}
                    • Rocketseat (Foco Prático e Comunidade)
                </Text>

                <Text style={estilos.subtitulo}>Como Participar da Comunidade?</Text>
                <Text style={estilos.texto}>
                    Além de estudar sozinho, você pode evoluir muito compartilhando códigos no GitHub, 
                    ajudando outros desenvolvedores em fóruns, respondendo dúvidas no Discord e 
                    participando de eventos globais de tecnologia — como Hackathons e conferências 
                    de desenvolvedores, que são ótimos ambientes para impulsionar o seu networking.
                </Text>

                <Text style={estilos.destaque}>
                    Escreva código. Resolva problemas. Crie o futuro da tecnologia! 💻🚀
                </Text>
            </ScrollView>

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={telaAnterior} />
            </View>

        </View>
    );
}

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#8a7373', 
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
        color: '#4976ca', 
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
        color: '#36569c', 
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
        width: 280,
        height: 160,
        resizeMode: 'cover',
        borderRadius: 8,
        marginBottom: 12,
        alignSelf: 'center',
    },
});

export default Tela03;