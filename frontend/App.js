import React from "react";
import { View, Text, TextInput, Button, StyleSheet, } from "react-native";

import createState from "./src/components/createState";
import createQuery from "./src/components/createQuery";
import CreateFlatList from "./src/components/CreateFlatList";
import PersonCard from "./src/components/PersonCard";
import { getPeople } from "./src/api/api";

export default function HomeScreen() {

    const query = createQuery(getPeople);

    const [search, setSearch] = createState("");
    const [city, setCity] = createState("All");
    const [sortOrder, setSortOrder] = createState("ASC");

    // Loading
    if (query.loading) {
        return (
            <View style={styles.center}>
                <Text>Loading...</Text>
            </View>
        );
    }

    // Error
    if (query.error) {
        return (
            <View style={styles.center}>
                <Text>{query.error}</Text>

                <Button
                    title="Refresh"
                    onPress={query.refetch}
                />
            </View>
        );
    }

    // Search
    let people = query.data.filter((person) =>
        person.name.toLowerCase().includes(search.toLowerCase())
    );

    // Filter
    if (city !== "All") {
        people = people.filter(
            (person) => person.city === city
        );
    }

    // Sort
    people.sort((a, b) => {
        if (sortOrder === "ASC") {
            return a.age - b.age;
        } else {
            return b.age - a.age;
        }
    });

   

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                People Directory
            </Text>

            <Text>Total People: {people.length}</Text>

            <TextInput
                placeholder="Search by name"
                value={search}
                onChangeText={setSearch}
                style={styles.input}
            />

            <View style={styles.buttonRow}>
                <Button
                    title="All"
                    onPress={() => setCity("All")}
                />

                <Button
                    title="Salem"
                    onPress={() => setCity("Salem")}
                />

                <Button
                    title="Chennai"
                    onPress={() => setCity("Chennai")}
                />
            </View>

            <View style={styles.buttonRow}>
                <Button
                    title="Age Ascending"
                    onPress={() => setSortOrder("ASC")}
                />

                <Button
                    title="Age Descending"
                    onPress={() => setSortOrder("DESC")}
                />
            </View>

            <View style={styles.buttonRow}>
                <Button
                    title="Refresh"
                    onPress={query.refetch}
                />
            </View>

            {people.length === 0 ? (
                <View style={styles.center}>
                    <Text>No People Found</Text>

                    <Button
                        title="Back Home"
                        onPress={() => {
                            setSearch("");
                            setCity("All");
                            query.refetch();
                        }}
                    />
                </View>
            ) : (
                <CreateFlatList
                    data={people}
                    renderItem={({ item }) => (
                        <PersonCard person={item} />
                    )}
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
    },

    input: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    },

    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 10,
    },

    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});