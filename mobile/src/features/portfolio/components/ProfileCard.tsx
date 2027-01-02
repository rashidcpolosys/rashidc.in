import { Text, View } from "react-native";

import LinkButton from "@/shared/ui/LinkButton";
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

      <View className="mt-2">
        <LinkButton label="Visit Website" url={websiteUrl} />
      </View>
    </View>
  );
}
