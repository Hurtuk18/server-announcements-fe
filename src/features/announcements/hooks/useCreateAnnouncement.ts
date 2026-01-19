import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAnnouncement, CreateAnnouncementBody } from "@/api/announcements.api.ts";

export function useCreateAnnouncement() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (body: CreateAnnouncementBody) => createAnnouncement(body),
        onSuccess: async () => {
            await qc.invalidateQueries({ queryKey: ["announcements"] });
        }
    });
}
