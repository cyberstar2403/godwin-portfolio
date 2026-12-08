"use client";

import { useActionState, useState } from "react";
import campusnestCapture from "@/assets/image/campusnest.webp";
import { saveProject } from "@/app/admin/actions";
import { AdminFeedback } from "@/components/admin/feedback";
import { localPath } from "@/lib/local-path";
import { maxImageBytes, writeUpToText, type ProjectContent, type ProjectImage } from "@/lib/project-content";

const acceptedImages = "image/jpeg,image/png,image/webp,image/gif";
type ImageSelection = { files: File[]; type: "cover" | "screenshots" };

const fields = [
  { key: "title", label: "Project title", max: 100 },
  { key: "category", label: "Category", max: 60 },
  { key: "videoUrl", label: "Video link", type: "url" },
  { key: "liveUrl", label: "Live demo link", type: "url" },
  { key: "repositoryUrl", label: "Repository link", type: "url" },
  { key: "mediaNote", label: "Media note", max: 300 },
] as const;

function ImageField({ image, kind, changeAlt, remove }: {
  image: ProjectImage;
  kind: string;
  changeAlt: (alt: string) => void;
  remove: () => void;
}) {
  const url = image.asset.kind === "bundled"
    ? campusnestCapture.src
    : localPath(`/admin/media/${image.asset.path}/`);
  return (
    <div className="admin-image-row">
      <img src={url} alt={image.alt} />
      <label>{kind} alt text <input value={image.alt} onChange={(event) => changeAlt(event.target.value)} maxLength={300} required /></label>
      <button className="admin-button" type="button" onClick={remove}>Remove {kind.toLowerCase()}</button>
    </div>
  );
}

export function ProjectEditor({
  id, draft, revision, status, published, slug,
}: {
  id: string;
  draft: ProjectContent;
  revision: string;
  status: string;
  published: boolean;
  slug: string;
}) {
  const [state, action, saving] = useActionState(saveProject.bind(null, id), {});
  const [text, setText] = useState({
    title: draft.title, category: draft.category, summary: draft.summary, writeUp: writeUpToText(draft.story),
    technologies: draft.technologies.join("\n"), videoUrl: draft.videoUrl, liveUrl: draft.liveUrl,
    repositoryUrl: draft.repositoryUrl, mediaNote: draft.mediaNote,
  });
  const [cover, setCover] = useState(draft.cover);
  const [screenshots, setScreenshots] = useState(draft.screenshots);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");
  const [retrySelection, setRetrySelection] = useState<ImageSelection | null>(null);
  const busy = saving || uploading;
  const isPublished = state.status ? state.status !== "Draft" : published;

  function setField(key: keyof typeof text, value: string) {
    setText((current) => ({ ...current, [key]: value }));
  }

  async function upload({ files, type }: ImageSelection) {
    if (!files.length || busy) return;
    setUploadError("");
    setUploadMessage("");
    setRetrySelection(null);
    if (type === "screenshots" && files.length + screenshots.length > 8) {
      setUploadError("A project can have up to eight screenshots.");
      return;
    }
    if (files.some((file) => !file.size || file.size > maxImageBytes)) {
      setUploadError("Each image must be 6 MB or smaller.");
      return;
    }

    setUploading(true);
    let completed = 0;
    let retryable = true;
    try {
      for (const file of files) {
        const form = new FormData();
        form.set("image", file);
        const response = await fetch(localPath(`/admin/upload/${id}/`), { method: "POST", body: form });
        const result = await response.json().catch(() => null);
        if (!response.ok || !result?.asset) {
          retryable = response.status >= 500 || response.ok;
          const message = response.status === 413 ? "The image is too large. Choose a smaller image." : "Could not upload the image.";
          setUploadError(result?.error || message);
          break;
        }
        const image: ProjectImage = { asset: result.asset, alt: "" };
        if (type === "cover") setCover(image);
        else setScreenshots((current) => [...current, image]);
        completed += 1;
      }
      if (completed === files.length) setUploadMessage("Upload complete. Add alt text and save your draft.");
    } catch {
      setUploadError("Could not reach the upload service. Try again in a moment.");
    } finally {
      if (retryable && completed < files.length) setRetrySelection({ files: files.slice(completed), type });
      setUploading(false);
    }
  }

  return (
    <form className="admin-form" action={action}>
      <div className="admin-page-heading">
        <div>
          <h1>Edit project</h1>
          <p className="admin-muted">/projects/{slug}/</p>
        </div>
        <span className="admin-status">{state.status ?? status}</span>
      </div>

      <input type="hidden" name="revision" value={state.revision ?? revision} />
      <input type="hidden" name="cover" value={JSON.stringify(cover)} />
      <input type="hidden" name="screenshots" value={JSON.stringify(screenshots)} />

      <fieldset className="admin-panel admin-form">
        <legend>Project details</legend>
        {fields.slice(0, 2).map(({ key, label }) => (
          <label key={key}>{label}<input name={key} value={text[key]} onChange={(event) => setField(key, event.target.value)} maxLength={key === "title" ? 100 : 60} required={key === "title"} /></label>
        ))}
        <label>One-line summary <input name="summary" value={text.summary} onChange={(event) => setField("summary", event.target.value)} maxLength={220} /></label>
        <label>Full write-up
          <small>Start a line with “## ” to add a section heading. Leave a blank line between paragraphs.</small>
          <textarea name="writeUp" rows={11} value={text.writeUp} onChange={(event) => setField("writeUp", event.target.value)} maxLength={64000} />
        </label>
        <label>Technologies
          <small>Enter one per line, or separate them with commas.</small>
          <textarea name="technologies" rows={4} value={text.technologies} onChange={(event) => setField("technologies", event.target.value)} maxLength={2200} />
        </label>
      </fieldset>

      <fieldset className="admin-panel admin-form">
        <legend>Cover and screenshots</legend>
        <p>Upload JPEG, PNG, WebP, or GIF files up to 6 MB each. Add a brief description for each image.</p>
        <label>{cover ? "Replace cover image" : "Upload cover image"}
          <input type="file" accept={acceptedImages} disabled={busy} onChange={(event) => {
            const files = Array.from(event.target.files ?? []);
            event.target.value = "";
            void upload({ files, type: "cover" });
          }} />
        </label>
        {cover && <ImageField image={cover} kind="Cover" changeAlt={(alt) => setCover({ ...cover, alt })} remove={() => setCover(null)} />}
        <label>Add screenshots
          <input type="file" accept={acceptedImages} multiple disabled={busy || screenshots.length >= 8} onChange={(event) => {
            const files = Array.from(event.target.files ?? []);
            event.target.value = "";
            void upload({ files, type: "screenshots" });
          }} />
        </label>
        {screenshots.map((image, index) => (
          <ImageField key={image.asset.kind === "upload" ? `${image.asset.path}-${index}` : `${image.asset.key}-${index}`}
            image={image} kind={`Screenshot ${index + 1}`}
            changeAlt={(alt) => setScreenshots(screenshots.map((item, itemIndex) => itemIndex === index ? { ...item, alt } : item))}
            remove={() => setScreenshots(screenshots.filter((_, itemIndex) => itemIndex !== index))}
          />
        ))}
        <AdminFeedback error={uploadError} message={uploading ? "Uploading images…" : uploadMessage} />
        {retrySelection && <button className="admin-button" type="button" disabled={busy}
          onClick={() => void upload(retrySelection)}>Retry upload</button>}
      </fieldset>

      <fieldset className="admin-panel admin-form">
        <legend>Links and media note</legend>
        {fields.slice(2).map((field) => (
          <label key={field.key}>{field.label}
            <input name={field.key} type={"type" in field ? field.type : "text"} value={text[field.key]}
              onChange={(event) => setField(field.key, event.target.value)} maxLength={"max" in field ? field.max : 2000} />
          </label>
        ))}
      </fieldset>

      <div className="admin-panel admin-save">
        <AdminFeedback error={state.error} message={saving ? "Saving changes…" : state.message} />
        <div className="admin-actions">
          <button className="admin-button" type="submit" name="intent" value="save" disabled={busy}>Save draft</button>
          <button className="admin-button" type="submit" name="intent" value="preview" disabled={busy}>Preview</button>
          <button className="admin-button admin-primary" type="submit" name="intent" value="publish" disabled={busy}>Publish changes</button>
          {isPublished && <button className="admin-button admin-danger" type="submit" name="intent" value="unpublish" formNoValidate disabled={busy}>Unpublish</button>}
        </div>
        <p className="admin-muted">Preview saves the current draft and opens it privately. Published pages use the last published version.</p>
      </div>
    </form>
  );
}
