import { http } from "./http";
import type {
    AnnouncementsListResponse,
    AnnouncementDto,
    ListAnnouncementsQuery,
    UpdateAnnouncementRequest
} from "./announcements.types";

export type AnnouncementFieldDefinition = {
    type: string;
    label: string;
    required: boolean;
    sortable: boolean;
    default: boolean;
    values?: Array<{ value: string; label: string }>;
};

export type DefinitionsResponse = {
    defaults?: {
        definitions?: {
            categories?: AnnouncementFieldDefinition;
        };
    };
};

export type CreateAnnouncementBody = {
    title: string;
    content: string;
    publicationDate: string; // MM/DD/YYYY HH:mm
    categories: string[];
};

export type AnnouncementResponse = {
    id: string;
    title: string;
    content: string;
    publicationDate: string;
    lastUpdate: string;
    categories: string[];
};

export async function getDefinitions(): Promise<any> {
    const res = await http.get(`/announcements/definitions`);
    return res.data as DefinitionsResponse;
}

export async function listAnnouncements(q: ListAnnouncementsQuery): Promise<AnnouncementsListResponse> {
    const params = new URLSearchParams();

    if (q.search) params.set("search", q.search);
    if (q.sort) params.set("sort", q.sort);
    if (q.order) params.set("order", q.order);

    // categories as repeated query params
    (q.categories ?? []).forEach((c) => params.append("categories", c));

    const res = await http.get(`/announcements?${params.toString()}`);
    return res.data;
}

export async function getAnnouncementById(id: string): Promise<AnnouncementDto> {
    const res = await http.get(`/announcements/${id}`);
    return res.data;
}

export async function updateAnnouncement(id: string, body: UpdateAnnouncementRequest): Promise<AnnouncementDto> {
    const res = await http.put(`/announcements/${id}`, body);
    return res.data;
}

export async function createAnnouncement(body: CreateAnnouncementBody) {
    const res = await http.post("/announcements", body);
    return res.data as AnnouncementResponse;
}
