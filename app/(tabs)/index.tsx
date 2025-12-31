import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { useSubscription } from '../../context/SubscriptionContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight, FadeOut } from 'react-native-reanimated';
import { PressableScale } from '../../components/PressableScale';

import { MeditationCard, MeditationItem } from '../../components/MeditationCard'; // Import component
import { MEDITATIONS } from '../../constants/data'; // Import data

const VIBES = [
    {
        icon: '😊',
        label: 'Happy',
        quotes: [
            "Radiate positivity. You are a light.",
            "Joy is a choice within you.",
            "Smile, and the world smiles back.",
            "Happiness blooms from within.",
            "Today is a gift.",
            "Embrace the sunshine in your soul.",
            "You are exactly where you need to be.",
            "Let your joy overflow.",
            "Gratitude turns we have into enough.",
            "Shine bright today."
        ]
    },
    // ... [Other vibes kept same, or move to data.ts if preferred, but leaving here is fine for now]
    {
        icon: '😔',
        label: 'Sad',
        quotes: [
            "It is okay not to be okay. Breathe.",
            "This too shall pass.",
            "Tears cleanse the soul.",
            "You are stronger than you know.",
            "Gentle with yourself today.",
            "Rainstorms make flowers grow.",
            "Healing takes time.",
            "You are loved.",
            "Breathe in peace, breathe out pain.",
            "One step at a time."
        ]
    },
    {
        icon: '😤',
        label: 'Stressed',
        quotes: [
            "Inhale peace, exhale chaos.",
            "You are in control of your breath.",
            "Slow down.",
            "The world can wait.",
            "Peace is power.",
            "Let go of what you can't control.",
            "Center yourself.",
            "Calm is your superpower.",
            "Focus on the now.",
            "Release the tension."
        ]
    },
];

export default function Home() {
    const { isPremium } = useSubscription();
    const router = useRouter();
    const [selectedVibe, setSelectedVibe] = useState<number | null>(null);
    const [affirmation, setAffirmation] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleCardPress = (item: MeditationItem) => {
        if (item.locked && !isPremium) {
            router.push('/paywall');
        } else {
            router.push({
                pathname: '/meditation/[id]',
                params: { id: item.id }
            });
        }
    };

    const handleVibeSelect = (index: number) => {
        setSelectedVibe(index);
        setAffirmation(null);
        setIsGenerating(true);

        setTimeout(() => {
            const quotes = VIBES[index].quotes;
            const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
            setAffirmation(randomQuote);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.background, '#202040']}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.greeting}>Good Morning,</Text>
                    <Text style={styles.title}>Ready to Zen?</Text>
                </View>

                {/* Vibe Feature */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.vibeSection}>
                    <GlassCard style={styles.vibeCard} intensity={25}>
                        <Text style={styles.vibeTitle}>AI Mood Check</Text>
                        <Text style={styles.vibeSubtitle}>How are you feeling today?</Text>

                        <View style={styles.emojisRow}>
                            {VIBES.map((vibe, index) => (
                                <PressableScale key={index} onPress={() => handleVibeSelect(index)} scaleTo={0.8}>
                                    <View
                                        style={[
                                            styles.emojiBtn,
                                            selectedVibe === index && styles.emojiBtnSelected
                                        ]}
                                    >
                                        <Text style={styles.emojiText}>{vibe.icon}</Text>
                                    </View>
                                </PressableScale>
                            ))}
                        </View>

                        <View style={{ minHeight: 60, justifyContent: 'center' }}>
                            {isGenerating && (
                                <Animated.View entering={FadeInDown} exiting={FadeOut}>
                                    <Text style={styles.generatingText}>✨ AI is generating your insight...</Text>
                                </Animated.View>
                            )}

                            {affirmation && !isGenerating && (
                                <Animated.View entering={FadeInRight} style={styles.affirmationBox}>
                                    <Ionicons name="sparkles" size={16} color="#FFD700" style={{ marginBottom: 4 }} />
                                    <Text style={styles.affirmationText}>"{affirmation}"</Text>
                                </Animated.View>
                            )}
                        </View>
                    </GlassCard>
                </Animated.View>

                <Text style={styles.sectionTitle}>Recommended</Text>

                {MEDITATIONS.map((item) => (
                    <MeditationCard
                        key={item.id}
                        item={item}
                        isPremium={isPremium}
                        onPress={handleCardPress}
                    />
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: 24,
        paddingTop: 60,
    },
    header: {
        marginBottom: 24,
    },
    greeting: {
        fontFamily: 'Outfit_300Light',
        fontSize: 24,
        color: 'rgba(255,255,255,0.7)',
    },
    title: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 32,
        color: '#FFF',
    },
    vibeSection: {
        marginBottom: 32,
    },
    vibeCard: {
        padding: 16,
    },
    vibeTitle: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 18,
        color: '#FFF',
        marginBottom: 4,
    },
    vibeSubtitle: {
        fontFamily: 'Outfit_300Light',
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 16,
    },
    emojisRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 16,
        gap: 12,
    },
    emojiBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    emojiBtnSelected: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderColor: '#FFF',
    },
    emojiText: {
        fontSize: 28,
    },
    generatingText: {
        fontFamily: 'Outfit_300Light',
        color: '#FFD700',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    affirmationBox: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    affirmationText: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 16,
        color: '#FFF',
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: 24,
    },
    sectionTitle: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 20,
        color: '#FFF',
        marginBottom: 16,
    },
});
