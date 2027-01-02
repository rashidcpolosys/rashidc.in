import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import LinkButton from "@/shared/ui/LinkButton";

import { useProject } from "../hooks/useProjects";

export default function ProjectDetailsScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { project } = useProject(slug);
  const insets = useSafeAreaInsets();

  if (!project) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-4">
        <Text className="text-base text-muted">Project not found.</Text>
      </View>
    );
  }

  const { title, region, tags, url, caseStudy } = project;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 p-4"
    >
      <View className="gap-2">
        <Text className="text-sm text-muted">{region}</Text>
        <Text
          accessibilityRole="header"
          className="text-3xl font-semibold text-foreground"
        >
          {title}
        </Text>
        <Text className="text-sm text-muted">{tags.join(" · ")}</Text>
      </View>

      {caseStudy ? (
        <>
          <Text className="text-base text-foreground">{caseStudy.summary}</Text>

          <View className="gap-1 rounded-2xl bg-card p-4">
            <Text className="text-base font-semibold text-foreground">
              {caseStudy.role}
            </Text>
            <Text className="text-sm text-muted">{caseStudy.company}</Text>
            <Text className="text-sm text-muted">{caseStudy.period}</Text>
          </View>

          <View className="gap-3">
            <Text
              accessibilityRole="header"
              className="text-xl font-semibold text-foreground"
            >
              What I did
            </Text>
            {caseStudy.highlights.map((highlight) => (
              <Text key={highlight} className="text-base text-foreground">
                • {highlight}
              </Text>
            ))}
          </View>
        </>
      ) : null}

      {url ? <LinkButton label="Open project" url={url} /> : null}
      <View style={{ height: insets.bottom }} />
    </ScrollView>
  );
}