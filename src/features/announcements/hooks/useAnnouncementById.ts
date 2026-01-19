import { useQuery } from "@tanstack/react-query";
import { getAnnouncementById } from "@/api/announcements.api.ts";

export function useAnnouncementById(id: string) {
    return useQuery({
        queryKey: ["announcements", "byId", id],
        queryFn: () => getAnnouncementById(id),
        enabled: Boolean(id)
    });
}
