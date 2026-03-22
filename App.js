import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

export default function App() {
    const lista = [
        { id: '1', nome: '1. The Heretic Anthem - Slipknot' },
        { id: '2', nome: '2. Last to Know - Three Days Grace' },
        { id: '3', nome: '3. Lost - Linkin Park' },
        { id: '4', nome: '4. Let Down - Radiohead' },
        { id: '5', nome: '5. Snakelike (The Stars Collide) - Whatsaheart' },
    ];

    function clicarItem(item) {
        alert('Você clicou em: ' + item.nome);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>🎵 Minhas Músicas</Text>
            <Text style={styles.subtitulo}>Top 5 de rock/metal alternativo</Text>

            <FlatList
                data={lista}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.card} onPress={() => clicarItem(item)}>
                        <Text style={styles.item}>{item.nome}</Text>
                    </TouchableOpacity>
                )}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
            />

            <StatusBar style='auto' />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ADD8E6',
        paddingTop: 50,
        alignItems: 'center',
    },

    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#1f2937',
    },

    subtitulo: {
        fontSize: 14,
        color: '#475569',
        marginBottom: 14,
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 14,
        marginVertical: 6,
        marginHorizontal: 16,
        borderRadius: 12,
        width: '90%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },

    item: {
        fontSize: 18,
        color: '#1f2937',
    },
});
