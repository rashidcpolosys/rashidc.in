import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type ProfileCardProps = {
  name: string;
  role: string;
  websiteUrl: string;
  location?: string;
};

export default function ProfileCard({
  name,
  role,
  websiteUrl,
  location,
}: ProfileCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      {location ? <Text style={styles.role}>{location}</Text> : null}

      <Pressable
        accessibilityRole="link"
        android_ripple={{ color: "#0369a1" }}
        onPress={() => Linking.openURL(websiteUrl)}
        style={({ pressed }) => [
          styles.button,
          pressed && Platform.OS === "ios" && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Visit Website</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    padding: 24,
    borderRadius: 16,
    backgroundColor: "#27272a",
  },
  name: {
    color: "#fafafa",
    fontSize: 28,
    fontWeight: "600",
  },
  role: {
    color: "#a1a1aa",
    fontSize: 16,
  },
  button: {
    minHeight: 48,
    marginTop: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#38bdf8",
    overflow: "hidden",
  },
  buttonText: {
    color: "#18181b",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonPressed: {
    opacity: 0.7,
  },
});
