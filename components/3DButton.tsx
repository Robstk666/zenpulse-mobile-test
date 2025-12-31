import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

interface ThreeDButtonProps {
    title: string;
    onPress?: () => void;
    style?: ViewStyle;
    variant?: 'primary' | 'secondary';
    width?: number | string;
}

export function ThreeDButton({ title, onPress, style, variant = 'primary', width = '100%' }: ThreeDButtonProps) {
    const translateY = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    const handlePressIn = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        translateY.value = withSpring(6, { mass: 0.5, stiffness: 200 }); // Sinks 6px down
    };

    const handlePressOut = () => {
        translateY.value = withSpring(0);
    };

    // Primary: White/Light gradient. Secondary: Dark gradient.
    const gradientColors = variant === 'primary'
        ? ['#FFFFFF', '#E8E8E8'] as const
        : ['#3A3A3A', '#222222'] as const;

    const textColor = variant === 'primary' ? '#000000' : '#FFFFFF';
    const shadowColor = variant === 'primary' ? '#888888' : '#000000';

    return (
        <View style={[styles.container, style, { width }]}>
            {/* Static Shadow Base implies the "hole" or depth */}
            <View style={[styles.shadowBase, { backgroundColor: shadowColor }]} />

            <Pressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.touchArea}
            >
                <Animated.View style={[styles.buttonBody, animatedStyle]}>
                    <LinearGradient
                        colors={gradientColors}
                        style={styles.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                    >
                        <View style={styles.highlight} />
                        <Text style={[styles.text, { color: textColor }]}>
                            {title.toUpperCase()}
                        </Text>
                    </LinearGradient>
                </Animated.View>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 52, // Reduced from 64
        marginVertical: 6,
    },
    touchArea: {
        flex: 1,
    },
    shadowBase: {
        position: 'absolute',
        bottom: 0,
        left: 2,
        right: 2,
        height: 48, // Reduced from 60
        borderRadius: 24, // Adjusted radius
        opacity: 0.5,
    },
    buttonBody: {
        height: 50, // Reduced from 60
        borderRadius: 25, // Adjusted radius
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 }, // Tighter shadow
        shadowOpacity: 0.2, // Lighter shadow
        shadowRadius: 3,
        elevation: 4,
    },
    gradient: {
        flex: 1,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    highlight: {
        position: 'absolute',
        top: 0,
        left: 10,
        right: 10,
        height: 18, // Scaled down
        borderBottomLeftRadius: 18,
        borderBottomRightRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.5)',
        opacity: 0.3, // Less intense
    },
    text: {
        fontSize: 14, // Reduced from 16
        fontFamily: 'Outfit_700Bold', // Explicit font if available, or fontWeight
        fontWeight: '700',
        letterSpacing: 0.5, // Reduced spacing
    },
});
