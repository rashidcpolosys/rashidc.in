import { View } from "react-native";

import ProfileCard from "@/features/portfolio/components/ProfileCard";

export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center bg-background p-4">
      <ProfileCard
        name="Rashid C"
        role="Full Stack Engineer"
        websiteUrl="https://www.rashidc.in"
        location="Dubai, UAE"
      />
    </View>
  );
}
