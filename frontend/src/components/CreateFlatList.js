import React from "react";
import { ScrollView, View } from "react-native";

export default function CreateFlatList({ data, renderItem }) {
    return (
        <ScrollView>
            {data.map((item, index) => (
                <View key={item.id ?? index}>
                    {renderItem({ item, index })}
                </View>
            ))}
        </ScrollView>
    );
}