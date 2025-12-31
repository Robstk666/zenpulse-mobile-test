import { Redirect } from 'expo-router';
// This screen acts as a redirect to the modal paywall or shows a "My Plan" view.
// For now, since Paywall is a screen, we will render it directly or redirect.
// Given the requirements, let's render a "My Plan" view if premium, else Paywall.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { useSubscription } from '../../context/SubscriptionContext';
import Paywall from '../paywall';
import { useRouter } from 'expo-router';
import { PressableScale } from '../../components/PressableScale';
import { ThreeDButton } from '../../components/3DButton';
import { Ionicons } from '@expo/vector-icons';

const BENEFITS = [
    { icon: 'lock-open-outline', label: 'All Meditations' },
    { icon: 'sparkles-outline', label: 'AI Assistant' },
    { icon: 'headset-outline', label: 'Offline Mode' },
];

export default function SubscribeScreen() {
    const { isPremium } = useSubscription();
    const router = useRouter();

    if (!isPremium) {
        return <Paywall />;
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.background, '#1A1A2E']}
                style={StyleSheet.absoluteFill}
            />
            <View style={styles.content}>
                <View style={styles.headerSpacer} />

                {/* Hero Card: Premium Membership Pass */}
                <GlassCard style={styles.heroCard} intensity={25}>
                    <LinearGradient
                        colors={['rgba(255,215,0,0.1)', 'rgba(0,0,0,0)']}
                        style={StyleSheet.absoluteFill}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>PREMIUM ACCESS</Text>
                        {/* Optional Logo Icon Layer */}
                        <Ionicons name="infinite" size={60} color="rgba(255,255,255,0.05)" style={styles.bgIcon} />
                    </View>

                    <View style={styles.cardBody}>
                        <View style={styles.statusRow}>
                            <Text style={styles.statusText}>Active</Text>
                            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                        </View>
                        <Text style={styles.validityText}>Valid until: Dec 31, 2026</Text>
                    </View>
                </GlassCard>

                {/* Feature Grid: Benefits */}
                <View style={styles.benefitsContainer}>
                    <Text style={styles.sectionLabel}>Your Benefits</Text>
                    <View style={styles.benefitsGrid}>
                        {BENEFITS.map((benefit, index) => (
                            <GlassCard key={index} style={styles.benefitItem} intensity={15}>
                                <Ionicons name={benefit.icon as any} size={24} color="#FFD700" style={{ marginBottom: 8 }} />
                                <Text style={styles.benefitLabel}>{benefit.label}</Text>
                            </GlassCard>
                        ))}
                    </View>
                </View>

                {/* Bottom Action: Manage Subscription (Wide Button) */}
                <View style={styles.bottomAction}>
                    <PressableScale onPress={() => router.push('/paywall')} style={{ width: '100%' }}>
                        <GlassCard style={styles.manageBtn} intensity={20}>
                            <Text style={styles.manageBtnText}>Manage Subscription</Text>
                        </GlassCard>
                    </PressableScale>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'flex-start', // Top aligned mostly
        paddingTop: 100, // Explicit top padding
    },
    headerSpacer: { height: 20 },

    // Hero Card
    heroCard: {
        width: '100%',
        aspectRatio: 1.58, // Credit Card Ratio
        padding: 24,
        justifyContent: 'space-between',
        marginBottom: 40,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 18,
        color: '#FFD700', // Gold
        letterSpacing: 2,
    },
    bgIcon: {
        position: 'absolute',
        right: -10,
        top: -10,
    },
    cardBody: {
        gap: 4,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusText: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 24,
        color: '#FFF',
    },
    validityText: {
        fontFamily: 'Outfit_300Light',
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
    },

    // Benefits
    benefitsContainer: {
        width: '100%',
        gap: 16,
    },
    sectionLabel: {
        fontFamily: 'Outfit_500Medium',
        color: 'rgba(255,255,255,0.5)',
        fontSize: 14,
        marginLeft: 4,
    },
    benefitsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    benefitItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: 100,
        backgroundColor: 'rgba(255,255,255,0.02)', // Tint tweak
    },
    benefitLabel: {
        fontFamily: 'Outfit_500Medium',
        color: '#FFF',
        fontSize: 12,
        textAlign: 'center',
    },

    // Bottom Action
    bottomAction: {
        position: 'absolute',
        bottom: 120, // Clear floating tab bar
        left: 24,
        right: 24,
    },
    manageBtn: {
        alignItems: 'center',
        paddingVertical: 16,
        borderColor: 'rgba(255,255,255,0.3)',
        borderWidth: 1,
    },
    manageBtnText: {
        fontFamily: 'Outfit_500Medium',
        color: '#FFF',
        fontSize: 16,
    }
});
