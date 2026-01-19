import {useEffect, useMemo, useRef, useState} from "react";
import { Link } from "react-router-dom";
import Select from "react-select";
import {
    ColumnDef,
    SortingState,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
    flexRender,
} from "@tanstack/react-table";

import type {
    AnnouncementsListResponse,
    ListAnnouncementsQuery,
} from "@/api/announcements.types.ts";
import { useAnnouncements } from "../hooks/useAnnouncements";
import { useAnnouncementDefinitions } from "../hooks/useAnnouncementDefinitions";
import { useDebouncedValue } from "../hooks/useDebouncedValue";


type Option = { value: string; label: string };
type AnnouncementRow = AnnouncementsListResponse["items"][number];

export function AnnouncementsListPage() {
    const defsQ = useAnnouncementDefinitions();

    const [search, setSearch] = useState("");
    const debouncedSearch = useDebouncedValue(search, 300);

    const [selectedCategories, setSelectedCategories] = useState<Option[]>([]);

    const didInitSortFromDefs = useRef(false);

    const [sorting, setSorting] = useState<SortingState>([
        { id: "lastUpdate", desc: true },
    ]);

    useEffect(() => {
        if (didInitSortFromDefs.current) return;

        const s = defsQ.data?.defaults?.listDefaults?.sort;
        if (!s?.field) return;

        didInitSortFromDefs.current = true;
        setSorting([{ id: s.field, desc: (s.order ?? "desc") === "desc" }]);
    }, [defsQ.data]);

    const query: ListAnnouncementsQuery = useMemo(() => {
        const { sort, order } = sortingToApi(sorting);
        return {
            search: debouncedSearch?.trim() ? debouncedSearch.trim() : undefined,
            categories: selectedCategories.length ? selectedCategories.map((o) => o.value) : undefined,
            sort,
            order,
        };
    }, [debouncedSearch, selectedCategories, sorting]);

    const q = useAnnouncements(query);

    useEffect(() => {
        if (q.isError) {
            alert("Error while loading announcements.");
        }
    }, [q.isError]);

    const categoryOptions: Option[] = useMemo(() => {
        const raw =
        defsQ.data?.defaults?.definitions?.announcement?.categories?.values ?? [];

        if (!Array.isArray(raw)) return [];

        return raw.map((v: any) => ({
            value: String(v.value),
            label: String(v.label ?? v.value),
        }));
    }, [defsQ.data]);


    const columns = useMemo<ColumnDef<AnnouncementRow>[]>(() => {
        return [
            {
                accessorKey: "title",
                header: "Title",
            },
            {
                accessorKey: "publicationDate",
                header: "Publication date",
            },
            {
                accessorKey: "lastUpdate",
                header: "Last update",
            },
            {
                accessorKey: "categories",
                header: "Category",
                cell: ({ row }) => (row.original.categories ?? []).join(", "),
                enableSorting: false,
            },
            {
                id: "actions",
                header: "",
                cell: ({ row }) => (
                    <Link className="btn secondary" to={`/announcements/${row.original.id}`}>
                        Edit
                    </Link>
                ),
                enableSorting: false,
            },
        ];
    }, []);

    const table = useReactTable({
        data: q.data?.items ?? [],
        columns,
        state: { sorting },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        manualSorting: true, // sorting rieši BE (posielame sort/order)
    });

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
                <h1 style={{ margin: 0 }}>Announcements</h1>
                <Link className="btn" to="/announcements/create">
                    Create
                </Link>
            </div>

            <div className="card" style={{ display: "grid", gap: 12 }}>
                <div className="row">
                    <div style={{ minWidth: 260 }}>
                        <label className="label">Search</label>
                        <input
                            className="input"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by title/content..."
                        />
                    </div>

                    <div style={{ minWidth: 320 }}>
                        <label className="label">Categories</label>
                        <Select
                            isMulti
                            options={categoryOptions}
                            value={selectedCategories}
                            onChange={(v) => setSelectedCategories(v as Option[])}
                        />
                    </div>
                </div>

                {q.isLoading && <div>Loading...</div>}
                {q.isError && <div>Error while loading announcements.</div>}

                <div style={{ overflowX: "auto" }}>
                    <table className="table">
                        <thead>
                        {table.getHeaderGroups().map((hg) => (
                            <tr key={hg.id}>
                                {hg.headers.map((h) => (
                                    <th
                                        key={h.id}
                                        onClick={h.column.getCanSort() ? h.column.getToggleSortingHandler() : undefined}
                                        style={{ cursor: h.column.getCanSort() ? "pointer" : "default" }}
                                    >
                                        {flexRender(h.column.columnDef.header, h.getContext())}
                                        {h.column.getIsSorted() === "asc" ? " ▲" : ""}
                                        {h.column.getIsSorted() === "desc" ? " ▼" : ""}
                                    </th>
                                ))}
                            </tr>
                        ))}
                        </thead>
                        <tbody>
                        {table.getRowModel().rows.map((r) => (
                            <tr key={r.id}>
                                {r.getVisibleCells().map((c) => (
                                    <td key={c.id}>{flexRender(c.column.columnDef.cell, c.getContext())}</td>
                                ))}
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                <div className="row" style={{ justifyContent: "space-between" }}>
                    <div>Total: {q.data?.total ?? 0}</div>
                </div>
            </div>
        </div>
    );
}

function sortingToApi(s: SortingState): { sort?: string; order?: "asc" | "desc" } {
    const first = s[0];
    if (!first) return { sort: "lastUpdate", order: "desc" };
    return { sort: first.id, order: first.desc ? "desc" : "asc" };
}
