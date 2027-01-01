import { StyleSheet, View } from "react-native";

import ProfileCard from "@/features/portfolio/components/ProfileCard";

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <ProfileCard
        name="Rashid C"
        role="Full Stack Engineer"
        websiteUrl="https://www.rashidc.in"
        location="Dubai, UAE"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
    backgroundColor: "#18181b",
  },
});
