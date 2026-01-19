import { useQuery } from "@tanstack/react-query";
import { getDefinitions } from "@/api/announcements.api.ts";

export function useAnnouncementDefinitions() {
    return useQuery({
        queryKey: ["announcements", "definitions"],
        queryFn: getDefinitions,
        staleTime: 5 * 60 * 1000
    });
}
