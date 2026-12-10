import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Gallery() {
  const [albums, setAlbums] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => { try { setAlbums(await api.listAlbums()); } catch (error) { setMsg("Error: " + error.message); } };
  useEffect(() => { load(); }, []);

  const saveAlbum = async (data) => {
    const { error } = await api.saveAlbum(data);
    if (error) { setMsg("Error: " + error); return; }
    setMsg("Album saved."); setEditing(null); await load();
  };
  const delAlbum = async (id) => { if (!confirm("Delete this album and its images?")) return; await api.deleteAlbum(id, true); await load(); };

  if (editing) {
    return (
      <div className="admin-page">
        <div className="admin-page-header"><button className="admin-btn" onClick={() => setEditing(null)}>← Back</button><h1>{editing.id ? "Edit Album" : "New Album"}</h1></div>
        {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
        <AlbumForm row={editing} onSave={saveAlbum} onCancel={() => setEditing(null)} />
        {editing.id && <AlbumImages album={editing} onChange={load} />}
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Gallery</h1><button className="admin-btn admin-btn-primary" onClick={() => setEditing({ title: "", description: "", cover_image: "", status: "draft" })}>+ New Album</button></div>
      {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
      {albums.length === 0 ? <div className="admin-card admin-empty">No albums yet.</div> : (
        <div className="admin-grid">
          {albums.map((a) => (
            <div key={a.id} className="admin-card">
              <div className="admin-gallery-cover" style={{ backgroundImage: `url(${a.cover_image})` }} />
              <strong>{a.title}</strong>
              <small>{(a.gallery_images || []).length} images · {a.status}</small>
              <div className="admin-row-actions">
                <button className="admin-btn admin-btn-sm" onClick={() => setEditing(a)}>Edit</button>
                <button className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => delAlbum(a.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AlbumForm({ row, onSave, onCancel }) {
  const [r, setR] = useState(row);
  const [uploading, setUploading] = useState(false);
  const set = (k) => (v) => setR((current) => ({ ...current, [k]: v }));
  return (
    <div className="admin-card admin-form">
      <FormFields.Text label="Title" value={r.title} onChange={set("title")} required />
      <FormFields.Text label="Description" value={r.description} onChange={set("description")} textarea />
      <FormFields.Image label="Cover image" value={r.cover_image} folder="gallery" onChange={set("cover_image")} onUploadingChange={setUploading} />
      <FormFields.Select label="Status" value={r.status} onChange={set("status")} options={[{value:"draft",label:"Draft"},{value:"published",label:"Published"},{value:"archived",label:"Archived"}]} />
      <FormFields.Checkbox label="Featured" checked={r.featured} onChange={(v) => setR({ ...r, featured: v })} />
      <FormFields.Actions onSave={() => { if (!uploading) onSave(r); }} onCancel={onCancel} saving={uploading} />
    </div>
  );
}

function AlbumImages({ album, onChange }) {
  const [images, setImages] = useState(album.gallery_images || []);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");

  const upload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true); setMsg("");
    for (const file of files) {
      const up = await api.uploadMediaFile(file, "gallery");
      if (up.error) { setMsg("Upload error: " + up.error); continue; }
      const image = await api.saveImage({ album_id: album.id, src: up.url, alt: album.title, sort: images.length });
      if (image.error) { setMsg("Upload error: " + image.error); continue; }
      const media = await api.saveMediaRecord({ name: file.name, url: up.url, type: "image", size: file.size });
      if (media.error) setMsg("Media record error: " + media.error);
    }
    setUploading(false);
    const fresh = await api.listAlbums();
    const updated = fresh.find((a) => a.id === album.id);
    setImages(updated?.gallery_images || []);
    onChange();
  };

  const remove = async (img) => { await api.deleteImage(img.id); setImages(images.filter((i) => i.id !== img.id)); onChange(); };

  return (
    <div className="admin-card">
      <h2>Images</h2>
      {msg && <div className="admin-alert admin-alert-error">{msg}</div>}
      <label className="admin-btn admin-btn-block">{uploading ? "Uploading…" : "Upload images"}<input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" onChange={upload} hidden /></label>
      <div className="admin-gallery-grid">
        {images.map((img) => (
          <div key={img.id} className="admin-gallery-item">
            <img src={img.src} alt={img.alt} loading="lazy" />
            <button className="admin-gallery-remove" onClick={() => remove(img)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}
