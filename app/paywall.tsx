import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassCard } from '../components/GlassCard';
import { ThreeDButton } from '../components/3DButton';
import { Colors } from '../constants/Colors';
import { useSubscription } from '../context/SubscriptionContext';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

const BENEFITS = [
    'Unlimited Access to All Meditations',
    'Personalized AI Mood Analysis',
    'Offline Listening',
    'High Quality Ambience Sounds'
];

export default function Paywall() {
    const router = useRouter();
    const { setPremium } = useSubscription();
    const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

    const handleTryFree = () => {
        setPremium(true);
        router.replace('/(tabs)');
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.background, '#1A1A2E', '#000']}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.content}>
                <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.header}>
                    <Text style={styles.proBadge}>PRO ACCESS</Text>
                    <Text style={styles.title}>Unlock Inner Peace</Text>
                    <Text style={styles.subtitle}>Elevate your mind with full access to our premium library.</Text>
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.benefitsContainer}>
                    {BENEFITS.map((benefit, index) => (
                        <View key={index} style={styles.benefitRow}>
                            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                            <Text style={styles.benefitText}>{benefit}</Text>
                        </View>
                    ))}
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.plansContainer}>
                    {/* Yearly Plan */}
                    <Pressable onPress={() => setSelectedPlan('yearly')}>
                        <GlassCard
                            style={[styles.planCard, selectedPlan === 'yearly' && styles.selectedPlan]}
                            intensity={selectedPlan === 'yearly' ? 80 : 30}
                            tint="dark"
                        >
                            <View style={styles.planHeader}>
                                <Text style={styles.planName}>Yearly</Text>
                                <View style={styles.saveBadge}>
                                    <Text style={styles.saveText}>BEST VALUE</Text>
                                </View>
                            </View>
                            <Text style={styles.planPrice}>$59.99 <Text style={styles.perPeriod}>/ year</Text></Text>
                            <Text style={styles.planSub}>$4.99 / month, billed annually</Text>
                            {selectedPlan === 'yearly' && (
                                <View style={styles.checkIcon}>
                                    <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                                </View>
                            )}
                        </GlassCard>
                    </Pressable>

                    {/* Monthly Plan */}
                    <Pressable onPress={() => setSelectedPlan('monthly')}>
                        <GlassCard
                            style={[styles.planCard, selectedPlan === 'monthly' && styles.selectedPlan]}
                            intensity={selectedPlan === 'monthly' ? 80 : 30}
                            tint="dark"
                        >
                            <Text style={styles.planName}>Monthly</Text>
                            <Text style={styles.planPrice}>$9.99 <Text style={styles.perPeriod}>/ month</Text></Text>
                            <Text style={styles.planSub}>Billed monthly</Text>
                            {selectedPlan === 'monthly' && (
                                <View style={styles.checkIcon}>
                                    <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                                </View>
                            )}
                        </GlassCard>
                    </Pressable>
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(800).springify()} style={styles.footer}>
                    <ThreeDButton title="Try 3 Days Free" onPress={handleTryFree} />
                    <Text style={styles.terms}>auto-renews after 3 days</Text>
                </Animated.View>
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
        paddingTop: 80,
        paddingBottom: 120, // Increased to clear Tab Bar when rendered in Subscribe tab
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    proBadge: {
        fontFamily: 'Outfit_700Bold',
        color: '#FFD700',
        fontSize: 12,
        letterSpacing: 2,
        marginBottom: 8,
    },
    title: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 36,
        color: '#FFF',
        marginBottom: 12,
        textAlign: 'center',
        textShadowColor: 'rgba(255, 255, 255, 0.3)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    subtitle: {
        fontFamily: 'Outfit_300Light',
        fontSize: 16,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
        lineHeight: 22,
        maxWidth: '80%',
    },
    benefitsContainer: {
        marginBottom: 40,
        gap: 12,
    },
    benefitRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    benefitText: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 16,
        color: '#FFF',
    },
    plansContainer: {
        gap: 16,
        marginBottom: 40,
    },
    planCard: {
        padding: 20,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedPlan: {
        borderColor: '#FFF',
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    planName: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
    },
    saveBadge: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    saveText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    planPrice: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 28,
        color: '#FFF',
        marginBottom: 4,
    },
    perPeriod: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.6)',
        fontFamily: 'Outfit_300Light',
    },
    planSub: {
        fontFamily: 'Outfit_300Light',
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
    },
    checkIcon: {
        position: 'absolute',
        top: 20,
        right: 20,
    },
    footer: {
        marginTop: 'auto',
        gap: 12,
        alignItems: 'center',
    },
    terms: {
        fontFamily: 'Outfit_300Light',
        fontSize: 12,
        color: 'rgba(255,255,255,0.4)',
    }
});
