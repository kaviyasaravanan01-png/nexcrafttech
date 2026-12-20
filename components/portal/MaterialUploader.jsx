"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

const MAX_BYTES = 50 * 1024 * 1024;

const safeName = (name) =>
  name.normalize("NFKD").replace(/[^\w.\-]+/g, "_").replace(/_+/g, "_").slice(-80) || "file";

/**
 * Adds a material. Files go straight from the browser to the PRIVATE storage bucket using the
 * signed-in user's session; storage and table policies (not this component) decide if it is allowed.
 * Props: scope ('course' | 'common'), courseSlug (required when scope is 'course')
 */
export default function MaterialUploader({ scope, courseSlug }) {
  const router = useRouter();
  const formRef = useRef(null);
  const [kind, setKind] = useState("document");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setMessage(null);
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") || "").trim();
    const moduleName = String(form.get("module") || "").trim() || null;
    const description = String(form.get("description") || "").trim() || null;
    const file = form.get("file");
    const url = String(form.get("url") || "").trim();

    if (!title) return setMessage({ type: "error", text: "Please enter a title." });
    if (kind === "document") {
      if (!(file instanceof File) || !file.size) return setMessage({ type: "error", text: "Choose a file to upload." });
      if (file.size > MAX_BYTES) return setMessage({ type: "error", text: "Files must be 50 MB or smaller. Share large videos as a link instead." });
    } else if (!/^https?:\/\//i.test(url)) {
      return setMessage({ type: "error", text: "Enter a link starting with https://" });
    }

    setBusy(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      return setMessage({ type: "error", text: "Your session has ended. Please sign in again." });
    }

    let storagePath = null;
    if (kind === "document") {
      storagePath = `${scope === "common" ? "common" : courseSlug}/${crypto.randomUUID()}-${safeName(file.name)}`;
      const { error: upErr } = await supabase.storage.from("materials").upload(storagePath, file, { contentType: file.type || undefined });
      if (upErr) {
        setBusy(false);
        return setMessage({ type: "error", text: `Upload failed: ${upErr.message}` });
      }
    }

    const { error } = await supabase.from("materials").insert({
      scope,
      course_slug: scope === "course" ? courseSlug : null,
      title,
      module: moduleName,
      description,
      kind,
      storage_path: storagePath,
      external_url: kind === "document" ? null : url,
      created_by: user.id,
    });

    if (error) {
      if (storagePath) await supabase.storage.from("materials").remove([storagePath]); // do not leave orphans
      setBusy(false);
      return setMessage({ type: "error", text: `Could not save: ${error.message}` });
    }

    formRef.current?.reset();
    setKind("document");
    setBusy(false);
    setMessage({ type: "ok", text: "Added. Learners can see it now." });
    router.refresh();
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="tc-card" style={{ display: "grid", gap: "0.85rem" }}>
      <div className="pt-form-grid">
        <div className="tc-field">
          <label className="tc-label" htmlFor="mu-title">Title</label>
          <input id="mu-title" name="title" className="tc-input" required maxLength={150} />
        </div>
        <div className="tc-field">
          <label className="tc-label" htmlFor="mu-module">Module / section <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label>
          <input id="mu-module" name="module" className="tc-input" maxLength={80} placeholder="e.g. Week 1 — Python basics" />
        </div>
        <div className="tc-field">
          <label className="tc-label" htmlFor="mu-kind">Type</label>
          <select id="mu-kind" className="tc-input" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="document">File (PDF, slides, zip…)</option>
            <option value="video">Video link</option>
            <option value="link">Web link</option>
          </select>
        </div>
      </div>
      {kind === "document" ? (
        <div className="tc-field">
          <label className="tc-label" htmlFor="mu-file">File (max 50 MB)</label>
          <input id="mu-file" name="file" type="file" className="tc-input" />
        </div>
      ) : (
        <div className="tc-field">
          <label className="tc-label" htmlFor="mu-url">Link</label>
          <input id="mu-url" name="url" type="url" className="tc-input" placeholder="https://" />
        </div>
      )}
      <div className="tc-field">
        <label className="tc-label" htmlFor="mu-desc">Description <span style={{ color: "rgba(255,255,255,0.3)" }}>(optional)</span></label>
        <input id="mu-desc" name="description" className="tc-input" maxLength={300} />
      </div>
      {message && <p className={message.type === "error" ? "tc-error" : "pt-banner ok"} role="status" style={{ margin: 0 }}>{message.text}</p>}
      <div>
        <button type="submit" className="tc-btn tc-btn-primary" disabled={busy}>{busy ? "Uploading…" : "Add material"}</button>
      </div>
    </form>
  );
}
