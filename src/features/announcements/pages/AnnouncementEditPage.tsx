import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAnnouncementById } from "../hooks/useAnnouncementById";
import { useUpdateAnnouncement } from "../hooks/useUpdateAnnouncement";
import { useAnnouncementDefinitions } from "../hooks/useAnnouncementDefinitions";
import { CategoryMultiSelect, Option } from "../components/CategoryMultiSelect";

function isValidPublicationDate(input: string): boolean {
    // strict: MM/DD/YYYY HH:mm
    // month 01-12, day 01-31, hour 00-23, minute 00-59
    const re = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}\s([01]\d|2[0-3]):[0-5]\d$/;
    return re.test(input.trim());
}

export function AnnouncementEditPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const defs = useAnnouncementDefinitions();
    const categoryOptions: Option[] = useMemo(() => {
        const raw =
            defs.data?.defaults?.definitions?.announcement?.categories?.values ?? [];

        if (!Array.isArray(raw)) return [];

        // raw je u teba objektové pole {value,label}[]
        return raw.map((v: any) => ({
            value: String(v.value),
            label: String(v.label ?? v.value),
        }));
    }, [defs.data]);


    const q = useAnnouncementById(id ?? "");
    const mut = useUpdateAnnouncement(id ?? "");

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [publicationDate, setPublicationDate] = useState("");
    const [cats, setCats] = useState<Option[]>([]);

    // init form values once when data arrives
    useEffect(() => {
        if (!q.data) return;

        setTitle(q.data.title ?? "");
        setContent(q.data.content ?? "");
        setPublicationDate(q.data.publicationDate ?? "");
        setCats((q.data.categories ?? []).map((c: string) => ({ value: c, label: c })));
    }, [q.data]);

    async function onSave() {
        const trimmedTitle = title.trim();
        const trimmedContent = content.trim();
        const trimmedPublicationDate = publicationDate.trim();
        const categoryValues = cats.map((c) => c.value);

        // Required fields validation (zadanie: všetky povinné)
        if (!trimmedTitle || !trimmedContent || !trimmedPublicationDate || categoryValues.length === 0) {
            alert("All fields are required (Title, Content, Publication date, Categories).");
            return;
        }

        // Publication date format validation (zadanie)
        if (!isValidPublicationDate(trimmedPublicationDate)) {
            alert("Publication date must be in format MM/DD/YYYY HH:mm");
            return;
        }

        try {
            await mut.mutateAsync({
                title: trimmedTitle,
                content: trimmedContent,
                publicationDate: trimmedPublicationDate,
                categories: categoryValues,
            });
            navigate(`/announcements`);
        } catch {
            // mutation error state is handled below, but we keep UX explicit
            alert("Update failed.");
        }
    }

    if (q.isLoading) return <div className="card">Loading...</div>;
    if (q.isError || !q.data) return <div className="card">Error / Not found.</div>;

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
                <h2 style={{ margin: 0 }}>Edit announcement</h2>
                <div className="row">
                    <Link className="btn secondary" to="/announcements">
                        Cancel
                    </Link>
                    <button className="btn" onClick={onSave} disabled={mut.isPending}>
                        Save
                    </button>
                </div>
            </div>

            <div className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <label>
                    Title
                    <input
                        className="input"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={{
                            width: "100%",
                            padding: 10,
                            borderRadius: 10,
                            border: "1px solid #2a2a2a"
                        }}
                    />
                </label>

                <label>
                    Content
                    <textarea
                        className="input"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={6}
                        style={{
                            width: "100%",
                            padding: 10,
                            borderRadius: 10,
                            border: "1px solid #2a2a2a"
                        }}
                    />
                </label>

                <label>
                    Publication date (MM/DD/YYYY HH:mm)
                    <input
                        className="input"
                        value={publicationDate}
                        onChange={(e) => setPublicationDate(e.target.value)}
                        style={{
                            width: "100%",
                            padding: 10,
                            borderRadius: 10,
                            border: "1px solid #2a2a2a"
                        }}
                    />
                </label>

                <label>
                    Categories
                    <CategoryMultiSelect options={categoryOptions} value={cats} onChange={setCats} />
                </label>

                {mut.isError ? <div style={{ color: "#ff6b6b" }}>Update failed.</div> : null}
            </div>
        </div>
    );
}
