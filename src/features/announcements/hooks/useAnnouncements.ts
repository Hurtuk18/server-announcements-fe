import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { listAnnouncements } from "@/api/announcements.api.ts";
import type {
    AnnouncementsListResponse,
    ListAnnouncementsQuery,
} from "@/api/announcements.types.ts";

export function useAnnouncements(query: ListAnnouncementsQuery) {
    return useQuery<AnnouncementsListResponse>({
        queryKey: ["announcements", query],
        queryFn: () => listAnnouncements(query),
        placeholderData: keepPreviousData,
    });
}
