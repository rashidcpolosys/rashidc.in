import { Linking, Pressable, Text, View } from "react-native";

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
    <View className="gap-2 rounded-2xl bg-card p-6">
      <Text className="text-3xl font-semibold text-foreground">{name}</Text>
      <Text className="text-base text-muted">{role}</Text>
      {location ? (
        <Text className="text-base text-muted">{location}</Text>
      ) : null}

      <Pressable
        accessibilityRole="link"
        android_ripple={{ color: "#0369a1" }}
        onPress={() => Linking.openURL(websiteUrl)}
        className="mt-2 min-h-12 items-center justify-center overflow-hidden rounded-xl bg-accent ios:active:opacity-70"
      >
        <Text className="text-base font-semibold text-on-accent">
          Visit Website
        </Text>
      </Pressable>
    </View>
  );
}
