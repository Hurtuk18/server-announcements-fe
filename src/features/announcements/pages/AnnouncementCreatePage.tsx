import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAnnouncementDefinitions } from "../hooks/useAnnouncementDefinitions";
import { useCreateAnnouncement } from "../hooks/useCreateAnnouncement";
import { CategoryMultiSelect, Option } from "../components/CategoryMultiSelect";

function isValidPublicationDate(v: string, pattern?: string) {
    if (!v) return false;
    if (!pattern) return true;
    try {
        const re = new RegExp(pattern);
        return re.test(v);
    } catch {
        return true;
    }
}

export function AnnouncementCreatePage() {
    const navigate = useNavigate();

    const defs = useAnnouncementDefinitions();

    const categoryOptions: Option[] = useMemo(() => {
        const values =
            defs.data?.defaults?.definitions?.announcement?.categories?.values ?? [];

        // BE posiela [{value,label}, ...]
        return values.map((v: any) => ({ value: v.value, label: v.label }));
    }, [defs.data]);

    const publicationPattern =
        defs.data?.defaults?.definitions?.announcement?.publicationDate?.pattern;

    const mut = useCreateAnnouncement();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [publicationDate, setPublicationDate] = useState("");
    const [cats, setCats] = useState<Option[]>([]);

    function validate(): string | null {
        if (!title.trim()) return "Title is required.";
        if (!content.trim()) return "Content is required.";
        if (!publicationDate.trim()) return "Publication date is required.";
        if (!isValidPublicationDate(publicationDate.trim(), publicationPattern)) {
            return "Publication date must be in format MM/DD/YYYY HH:mm";
        }
        if (cats.length === 0) return "At least one category is required.";
        return null;
    }

    async function onCreate() {
        const err = validate();
        if (err) {
            alert(err);
            return;
        }
        navigate("/announcements");
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
                <h2 style={{ margin: 0 }}>Create announcement</h2>
                <div className="row">
                    <Link className="btn secondary" to="/announcements">
                        Cancel
                    </Link>
                    <button className="btn" onClick={onCreate} disabled={mut.isPending}>
                        Create
                    </button>
                </div>
            </div>

            <div className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <label>
                    Title
                    <input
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
                        value={publicationDate}
                        onChange={(e) => setPublicationDate(e.target.value)}
                        placeholder="01/18/2026 12:30"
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

                {mut.isError ? <div style={{ color: "#ff6b6b" }}>Create failed.</div> : null}
            </div>
        </div>
    );
}
