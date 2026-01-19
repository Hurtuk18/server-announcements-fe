export type CategoryCode = string;

export type AnnouncementListItemDto = {
    id: string;
    title: string;
    publicationDate: string;
    lastUpdate: string;
    categories: CategoryCode[];
};

export type AnnouncementDto = {
    id: string;
    title: string;
    content: string;
    publicationDate: string;
    lastUpdate: string;
    categories: CategoryCode[];
};

export type AnnouncementsListResponse = {
    items: AnnouncementListItemDto[];
    total: number;
};

export type ListAnnouncementsQuery = {
    search?: string;
    categories?: CategoryCode[];
    sort?: string;
    order?: "asc" | "desc";
};

export type UpdateAnnouncementRequest = {
    title: string;
    content: string;
    categories: CategoryCode[];
    publicationDate: string;
};
