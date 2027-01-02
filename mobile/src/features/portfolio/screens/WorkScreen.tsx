import { FlatList, Text } from "react-native";

import Screen from "@/shared/ui/Screen";

import ProjectCard from "../components/ProjectCard";
import { useProjects } from "../hooks/useProjects";

export default function WorkScreen() {
  const { projects } = useProjects();

  return (
    <Screen title="Work">
      <FlatList
        data={projects}
        keyExtractor={(project) => project.slug}
        renderItem={({ item }) => <ProjectCard project={item} />}
        ListEmptyComponent={
          <Text className="text-base text-muted">No projects yet.</Text>
        }
        contentInsetAdjustmentBehavior="automatic"
        className="flex-1"
        contentContainerClassName="gap-4 pb-6"
      />
    </Screen>
  );
}
