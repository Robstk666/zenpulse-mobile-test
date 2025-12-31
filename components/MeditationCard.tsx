import React from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { PressableScale } from './PressableScale';

export interface MeditationItem {
    id: number;
    title: string;
    duration: string;
    category: string;
    locked: boolean;
    image: ImageSourcePropType;
}

interface MeditationCardProps {
    item: MeditationItem;
    isPremium: boolean;
    onPress: (item: MeditationItem) => void;
}

export function MeditationCard({ item, isPremium, onPress }: MeditationCardProps) {
    const isLocked = item.locked && !isPremium;

    return (
        <PressableScale onPress={() => onPress(item)} style={{ marginBottom: 16 }}>
            <View style={[styles.cardWrapper, isLocked && styles.cardLockedWrapper]}>
                <ImageBackground
                    source={item.image}
                    style={styles.cardImage}
                    imageStyle={{ borderRadius: 24 }}
                >
                    <LinearGradient
                        colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.8)']}
                        style={StyleSheet.absoluteFill}
                    />

                    <View style={styles.cardOverlay}>
                        <View style={styles.cardContent}>
                            <View>
                                <Text style={styles.meditationTitle}>{item.title}</Text>
                                <Text style={styles.meditationMeta}>{item.category} • {item.duration}</Text>
                            </View>

                            <View style={[styles.playButton, isLocked && styles.lockButton]}>
                                {/* Mini Image for extra detail/layering inside the button */}
                                <View style={styles.miniImageContainer}>
                                    <Image source={item.image} style={styles.miniImage} />
                                    <View style={styles.miniImageOverlay} />
                                </View>
                                <Ionicons
                                    name={isLocked ? "lock-closed" : "play"}
                                    size={16}
                                    color="#FFF"
                                    style={{ zIndex: 2 }}
                                />
                            </View>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        </PressableScale>
    );
}

const styles = StyleSheet.create({
    cardWrapper: {
        height: 120,
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#1A1A2E', // Fallback color
        justifyContent: 'flex-end',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    cardLockedWrapper: {
        opacity: 0.9,
    },
    cardImage: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    cardOverlay: {
        padding: 20,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    meditationTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 20,
        color: '#FFF',
        marginBottom: 4,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    meditationMeta: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
    },
    playButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
        overflow: 'hidden', // Contain mini image
    },
    lockButton: {
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderColor: 'rgba(255,255,255,0.1)',
    },
    miniImageContainer: {
        ...StyleSheet.absoluteFillObject,
    },
    miniImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        opacity: 0.5,
    },
    miniImageOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
    }
});
