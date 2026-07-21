import React from "react";
import { View, Text, Image } from "react-native";

export default function PersonCard({ person }) {
    return (
        <View
            style={{
                borderWidth: 1,
                margin: 10,
                padding: 10,
            }}
        >

            <Image
                source={{ uri: person.image }}
                style={{
                    width: 80,
                    height: 80,
                }}

            />

            <Text>Name : {person.name}</Text>
            <Text>Age : {person.age}</Text>
            <Text>Occupation : {person.occupation}</Text>
            <Text>City : {person.city}</Text>
            <Text>Email : {person.email}</Text>
        </View>
    );
}