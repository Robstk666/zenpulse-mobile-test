import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Image, ScrollView, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur'; // Added for specific glass effects
import { PressableScale } from '../../components/PressableScale';

export default function Profile() {
    const [name, setName] = useState('Dany');
    const [surname, setSurname] = useState('Phantom');
    const [year, setYear] = useState('1998');

    // Settings State
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState(true);

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.background, '#1A1A2E']}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.headerTitle}>Identity</Text>

                <GlassCard style={styles.businessCard} intensity={100} tint="light">
                    <View style={styles.cardContent}>
                        {/* Clickable Avatar/Cover Area */}
                        <PressableScale onPress={() => alert('Change Picture')} style={styles.avatarSection}>
                            <View style={styles.avatarContainer}>
                                <Image
                                    source={{ uri: 'https://picsum.photos/seed/avatar/200/200' }}
                                    style={styles.avatar}
                                />
                                <View style={styles.avatarBorder} />
                                <View style={styles.cameraIcon}>
                                    <Ionicons name="camera" size={14} color="#FFF" />
                                </View>
                            </View>
                        </PressableScale>

                        {/* Details Section */}
                        <View style={styles.infoContainer}>
                            <View style={styles.infoRow}>
                                <View style={styles.inputWrap}>
                                    <Text style={styles.label}>FIRST NAME</Text>
                                    <TextInput
                                        value={name}
                                        onChangeText={setName}
                                        style={styles.input}
                                        placeholderTextColor="#888"
                                    />
                                </View>
                            </View>

                            <View style={styles.infoRow}>
                                <View style={styles.inputWrap}>
                                    <Text style={styles.label}>LAST NAME</Text>
                                    <TextInput
                                        value={surname}
                                        onChangeText={setSurname}
                                        style={styles.input}
                                        placeholderTextColor="#888"
                                    />
                                </View>
                            </View>

                            <View style={styles.footerRow}>
                                <View>
                                    <Text style={styles.label}>EST.</Text>
                                    <TextInput
                                        value={year}
                                        onChangeText={setYear}
                                        style={styles.yearInput}
                                        keyboardType="numeric"
                                    />
                                </View>
                                <Ionicons name="finger-print" size={60} color="rgba(0,0,0,0.05)" />
                            </View>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionHeader}>Settings</Text>

                {/* Compact Glass Switches */}
                <View style={styles.settingsRow}>
                    <GlassCard style={styles.settingPill} intensity={30}>
                        <View style={styles.settingContent}>
                            <Ionicons name="moon" size={20} color="#FFF" />
                            <Text style={styles.settingText}>Dark</Text>
                            <Switch
                                value={darkMode}
                                onValueChange={setDarkMode}
                                trackColor={{ false: '#767577', true: '#81b0ff' }}
                                thumbColor={darkMode ? '#f5dd4b' : '#f4f3f4'}
                                ios_backgroundColor="#3e3e3e"
                                style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                            />
                        </View>
                    </GlassCard>

                    <GlassCard style={styles.settingPill} intensity={30}>
                        <View style={styles.settingContent}>
                            <Ionicons name="notifications" size={20} color="#FFF" />
                            <Text style={styles.settingText}>Notify</Text>
                            <Switch
                                value={notifications}
                                onValueChange={setNotifications}
                                trackColor={{ false: '#767577', true: '#4CAF50' }}
                                thumbColor={'#FFF'}
                                ios_backgroundColor="#3e3e3e"
                                style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                            />
                        </View>
                    </GlassCard>
                </View>

                {/* Compact Sign Out */}
                <PressableScale style={styles.signOutBtn} onPress={() => alert('Sign Out')}>
                    <Text style={styles.signOutText}>Sign Out</Text>
                </PressableScale>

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
        alignItems: 'center',
        paddingBottom: 40,
    },
    headerTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 24,
        color: '#FFF',
        marginBottom: 20,
        alignSelf: 'flex-start',
    },
    businessCard: {
        width: '100%',
        backgroundColor: '#FFF', // Solid white/light background
        borderRadius: 24,
        marginBottom: 30,
        overflow: 'hidden',
    },
    cardContent: {
        padding: 24,
    },
    avatarSection: {
        marginBottom: 20,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F0F0F0',
        padding: 4,
        alignSelf: 'flex-start', // Align left like a ID card
    },
    avatar: {
        width: '100%',
        height: '100%',
        borderRadius: 50,
    },
    avatarBorder: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    cameraIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#000',
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    infoContainer: {
        gap: 16,
    },
    infoRow: {
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
        paddingBottom: 4,
    },
    inputWrap: {
        gap: 2,
    },
    label: {
        fontSize: 10,
        fontFamily: 'Outfit_700Bold',
        color: 'rgba(0,0,0,0.4)',
        letterSpacing: 1,
    },
    input: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 18,
        color: '#000',
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
    },
    yearInput: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 16,
        color: '#000',
    },
    sectionHeader: {
        alignSelf: 'flex-start',
        fontFamily: 'Outfit_500Medium',
        fontSize: 18,
        color: '#FFF',
        marginBottom: 16,
    },
    settingsRow: {
        flexDirection: 'row',
        gap: 12, // Reduced gap
        width: '100%',
    },
    settingPill: {
        flex: 1, // Equal width
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.05)',
        // No minWidth needed if flex:1
    },
    settingContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 4, // Slight inner padding adjustment
    },
    settingText: {
        fontFamily: 'Outfit_500Medium',
        color: '#FFF',
        fontSize: 14,
        marginLeft: 8,
        marginRight: 'auto', // Push text to left
    },
    signOutBtn: {
        marginTop: 24,
        alignSelf: 'center',
        paddingVertical: 12,
        paddingHorizontal: 24,
    },
    signOutText: {
        color: '#FF6B6B',
        fontFamily: 'Outfit_500Medium',
        fontSize: 14,
    }
});
