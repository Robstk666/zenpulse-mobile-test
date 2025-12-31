import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { PressableScale } from '../../components/PressableScale';
import { LinearGradient } from 'expo-linear-gradient';
import { MEDITATIONS } from '../../constants/data';

export default function MeditationModal() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    // Lookup meditation
    const meditation = MEDITATIONS.find(m => m.id === Number(id));

    // Fallback if not found
    if (!meditation) return null;

    return (
        <View style={styles.container}>
            <ImageBackground
                source={meditation.image}
                style={styles.background}
                resizeMode="cover"
            >
                {/* Vignette / Dark Overlay for Atmosphere */}
                <LinearGradient
                    colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']}
                    style={StyleSheet.absoluteFill}
                />

                {/* Close Button */}
                <PressableScale onPress={() => router.back()} style={styles.closeBtnContainer}>
                    <BlurView intensity={30} tint="light" style={styles.closeBtn}>
                        <Ionicons name="close" size={24} color="#FFF" />
                    </BlurView>
                </PressableScale>

                {/* Main Content */}
                <View style={styles.content}>
                    <Text style={styles.title}>{meditation.title}</Text>
                    <Text style={styles.subtitle}>{meditation.category} • {meditation.duration}</Text>

                    <View style={styles.spacer} />

                    {/* Playback Controls */}
                    <View style={styles.controlsContainer}>
                        <Ionicons name="play-skip-back" size={32} color="#FFF" />
                        <View style={styles.playBtn}>
                            <Ionicons name="play" size={48} color="#FFF" style={{ marginLeft: 4 }} />
                        </View>
                        <Ionicons name="play-skip-forward" size={32} color="#FFF" />
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    background: {
        flex: 1,
        justifyContent: 'center',
    },
    closeBtnContainer: {
        position: 'absolute',
        top: 60,
        right: 24,
        zIndex: 10,
        borderRadius: 20,
        overflow: 'hidden',
    },
    closeBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    content: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 32,
        paddingBottom: 60,
        alignItems: 'center',
    },
    textContainer: {
        alignItems: 'center',
        gap: 8,
    },
    category: { // Kept for legacy textual alignment if needed, but not used in new layout primarily
        fontFamily: 'Outfit_500Medium',
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
    title: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 32,
        color: '#FFF',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: 'Outfit_300Light',
        fontSize: 18,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 40,
    },
    spacer: {
        height: 40,
    },
    duration: {
        fontFamily: 'Outfit_300Light',
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
    },
    controlsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '80%', // Adjusted width for better control spacing
    },
    controlBtn: {
        padding: 10,
    },
    playBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
});
