import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAnnouncement } from "@/api/announcements.api.ts";

export function useUpdateAnnouncement(id: string) {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (body: any) => updateAnnouncement(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["announcements"] });
        }
    });
}
