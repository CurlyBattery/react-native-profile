import React from 'react';
import {View, Text, Button, Pressable, StyleSheet} from "react-native";
import {Stack, useRouter} from "expo-router";

const HomeScreen = () => {
    const router = useRouter();

    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Домашний Экран',
                    headerRight: () => (
                      <View style={styles.header}>
                          <Pressable
                              style={styles.button}
                              onPress={() => router.push('/profile')}
                          >
                              <Text style={styles.text}>Я</Text>
                          </Pressable>
                      </View>
                    )
                }}
            />

            <View style={styles.container}>
                <Text>Home</Text>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    header: {
        padding: 20,
    },
    button: {
        padding: 10,
        backgroundColor: 'blue',
        borderRadius: '50%',
        width: 50,
        height: 50,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: 'white',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
})

export default HomeScreen;