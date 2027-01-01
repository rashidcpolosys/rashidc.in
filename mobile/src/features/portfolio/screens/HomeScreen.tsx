import ProfileCard from "@/features/portfolio/components/ProfileCard";
import Screen from "@/shared/ui/Screen";

export default function HomeScreen() {
  return (
    <Screen title="Home">
      <ProfileCard
        name="Rashid C"
        role="Full Stack Engineer"
        websiteUrl="https://www.rashidc.in"
        location="Dubai, UAE"
      />
    </Screen>
  );
}
