import React, {useState} from 'react';
import {View, Text, StyleSheet, Image, TextInput, ScrollView, Pressable, FlatList} from "react-native";
import {Stack} from "expo-router";

const profile = require('../assets/images/profile.jpg');
const TAB_STATE = {
    FRIENDS: 'friends',
    PHOTOS: 'photos',
    ACHIEVEMENTS:  'achievements',
};

const friends = [
    { id: '1', name: 'Artem' },
    { id: '2', name: 'Egor' },
    { id: '3', name: 'Islam' },
];

const photos = [
    { id: '1', uri: 'photo1' },
    { id: '2', uri: 'photo2' },
    { id: '3', uri: 'photo3' },
];

const achievements = [
    { id: '1', title: 'Ачивка первая' },
    { id: '2', title: 'Ачивка вторая' },
    { id: '3', title: 'Ачивка третья' },
];


const ProfileScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [activeTab, setActiveTab] = useState(TAB_STATE.FRIENDS);

    const renderFriendItem = ({ item }: {item: { id: string, name: string }}) => {
        return (
            <View>
                <Text>{item.name}</Text>
            </View>
        )
    };

    const renderPhotoItem = ({ item }: {item: { id: string, uri: string }}) => {
        return (
            <View>
                <Text>{item.uri}</Text>
            </View>
        )
    };

    const renderAchievementItem = ({ item }: {item: { id: string, title: string }}) => {
        return (
            <View>
                <Text>{item.title}</Text>
            </View>
        )
    };

    const renderContent = () => {
        switch (activeTab) {
            case TAB_STATE.FRIENDS:
                return (
                    <FlatList
                        renderItem={renderFriendItem}
                        data={friends}
                        keyExtractor={(item) => item.id}
                    />
                )
            case TAB_STATE.PHOTOS:
                return (
                    <FlatList
                        renderItem={renderPhotoItem}
                        data={photos}
                        keyExtractor={(item) => item.id}
                    />
                )
            case TAB_STATE.ACHIEVEMENTS:
                return (
                    <FlatList
                        renderItem={renderAchievementItem}
                        data={achievements}
                        keyExtractor={(item) => item.id}
                    />
                )
        }
    };

    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Профиль пользователя',
                }}
            />
            <ScrollView>
                <View style={styles.imageContainer}>
                    <Image
                        style={styles.image}
                        source={profile}
                    />
                </View>
                <View style={styles.contentContainer}>
                    <View style={styles.editContainer}>
                        <Text style={styles.editTitle}>Редактирование личных данных</Text>

                        <TextInput
                            style={styles.editInput}
                            value={name}
                            onChangeText={setName}
                            placeholder={'Имя пользователя..'}
                        />

                        <TextInput
                            style={styles.editInput}
                            value={age}
                            onChangeText={setAge}
                            placeholder={'Возраст..'}
                            keyboardType={'numeric'}
                        />

                        <TextInput
                            style={styles.editInput}
                            value={email}
                            onChangeText={setEmail}
                            placeholder={'Почта..'}
                            keyboardType={'email-address'}
                        />
                    </View>

                    <View style={styles.menuContainer}>
                        <Pressable
                            style={[
                                styles.menuItem,
                                activeTab === TAB_STATE.FRIENDS && styles.menuItemActive
                            ]}
                            onPress={() => setActiveTab(TAB_STATE.FRIENDS)}
                        >
                            <Text style={styles.menuText}>Друзья</Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.menuItem,
                                activeTab === TAB_STATE.PHOTOS && styles.menuItemActive
                            ]}
                            onPress={() => setActiveTab(TAB_STATE.PHOTOS)}
                        >
                            <Text style={styles.menuText}>Фото</Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.menuItem,
                                activeTab === TAB_STATE.ACHIEVEMENTS && styles.menuItemActive
                            ]}
                            onPress={() => setActiveTab(TAB_STATE.ACHIEVEMENTS)}
                        >
                            <Text style={styles.menuText}>Достижения</Text>
                        </Pressable>
                    </View>

                    {renderContent()}
                </View>
            </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imageContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#802da3',
    },
    image: {
        width: 125,
        height: 125,
        borderRadius: '50%',
    },
    contentContainer: {
        padding: 20,
        gap: 20,
    },
    editContainer: {
        gap: 20,
    },
    editTitle: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
    editInput: {
        padding: 10,
        backgroundColor: '#a3a0a3',
        borderColor: '#802da3',
        borderWidth: 1,
        borderRadius: 5,
        fontSize: 12
    },

    menuContainer: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 8,
    },
    menuItem: {
        flex: 1,
        padding: 15,
        alignItems: 'center',
        borderBottomWidth: 2,
    },
    menuItemActive: {
        borderBottomColor: '#b87ed1',
        fontWeight: 'bold',
    },
    menuText: {
        fontSize: 14,
    }
})

export default ProfileScreen;