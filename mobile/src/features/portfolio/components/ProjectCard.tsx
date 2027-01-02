import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import type { Project } from "../types";

const MAX_VISIBLE_TAGS = 3;

type ProjectCardProps = { project: Project };

export default function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, region, tags, inProgress } = project;
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenCount = tags.length - visibleTags.length;

  return (
    <Link href={{ pathname: "/projects/[slug]", params: { slug } }} asChild>
      <Pressable
        android_ripple={{ color: "#71717a" }}
        className="gap-3 overflow-hidden rounded-2xl bg-card p-4 ios:active:opacity-70"
      >
        <View className="flex-row justify-between">
          <Text className="text-sm text-muted">{region}</Text>
          {inProgress ? (
            <Text className="text-sm font-medium text-warning">
              In progress
            </Text>
          ) : null}
        </View>

        <Text className="text-lg font-semibold text-foreground">{title}</Text>

        <View className="flex-row flex-wrap gap-2">
          {visibleTags.map((tag) => (
            <Text
              key={tag}
              className="rounded-md bg-background px-2 py-1 text-xs text-muted"
            >
              {tag}
            </Text>
          ))}
          {hiddenCount > 0 ? (
            <Text className="px-1 py-1 text-xs text-muted">+{hiddenCount}</Text>
          ) : null}
        </View>
      </Pressable>
    </Link>
  );
}