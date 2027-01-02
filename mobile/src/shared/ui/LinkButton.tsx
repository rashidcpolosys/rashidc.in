import { Linking, Pressable, Text } from "react-native";

type LinkButtonProps = {
  label: string;
  url: string;
};

export default function LinkButton({ label, url }: LinkButtonProps) {
  return (
    <Pressable
      accessibilityRole="link"
      android_ripple={{ color: "#0369a1" }}
      onPress={() => Linking.openURL(url)}
      className="min-h-12 items-center justify-center overflow-hidden rounded-xl bg-accent ios:active:opacity-70"
    >
      <Text className="text-base font-semibold text-on-accent">{label}</Text>
    </Pressable>
  );
}
