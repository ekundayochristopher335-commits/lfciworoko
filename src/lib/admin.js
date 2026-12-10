import { supabase, isCmsConfigured } from "./supabase";
import { getCurrentRole } from "./cms";

const authed = async () => {
  const r = await getCurrentRole();
  if (!r) throw new Error("Not authenticated");
  return r;
};

async function upsertRow(table, payload) {
  if (payload.id) {
    const { error } = await supabase.from(table).upsert({ ...payload, id: payload.id });
    return { error: error?.message };
  }
  const { error } = await supabase.from(table).insert(payload);
  return { error: error?.message };
}

const touch = () => ({ deleted_at: new Date().toISOString() });

const qByStatus = (table, filter) => {
  let q = supabase.from(table).select("*").order("created_at", { ascending: false });
  q = filter === "trash" ? q.not("deleted_at", "is", null) : q.is("deleted_at", null);
  if (filter === "published") q = q.eq("status", "published");
  else if (filter === "draft") q = q.eq("status", "draft");
  else if (filter === "archived") q = q.eq("status", "archived");
  else if (filter === "pending") q = q.eq("status", "pending");
  return q;
};

const softDelete = async (table, id) => {
  const { error } = await supabase.from(table).update(touch()).eq("id", id);
  return { error: error?.message };
};
const hardDelete = async (table, id) => {
  const { error } = await supabase.from(table).delete().eq("id", id);
  return { error: error?.message };
};
const restoreRow = async (table, id) => {
  const { error } = await supabase.from(table).update({ deleted_at: null }).eq("id", id);
  return { error: error?.message };
};

/* ---------- SERVICES ---------- */
export const listServices = async (filter = "all") => { await authed(); let q = supabase.from("services").select("*").order("sort"); q = filter === "trash" ? q.not("deleted_at", "is", null) : q.is("deleted_at", null); const { data, error } = await q; if (error) throw error; return data || []; };
export const saveService = (p) => upsertRow("services", p);
export const deleteService = async (id, hard = false) => { await authed(); return hard ? hardDelete("services", id) : softDelete("services", id); };
export const restoreService = (id) => restoreRow("services", id);

/* ---------- EVENTS ---------- */
export const listEvents = async (filter = "all") => { await authed(); const { data } = await qByStatus("events", filter); return data || []; };
export const saveEvent = async (p) => { await authed(); const row = { ...p }; if (row.status === "published" && !row.published_at) row.published_at = new Date().toISOString(); return upsertRow("events", row); };
export const deleteEvent = async (id, hard = false) => { await authed(); return hard ? hardDelete("events", id) : softDelete("events", id); };
export const restoreEvent = (id) => restoreRow("events", id);

/* ---------- SERMONS ---------- */
export const listSermons = async (filter = "all") => { await authed(); const { data } = await qByStatus("sermons", filter); return data || []; };
export const saveSermon = async (p) => { await authed(); const row = { ...p }; if (row.status === "published" && !row.published_at) row.published_at = new Date().toISOString(); return upsertRow("sermons", row); };
export const deleteSermon = async (id, hard = false) => { await authed(); return hard ? hardDelete("sermons", id) : softDelete("sermons", id); };
export const restoreSermon = (id) => restoreRow("sermons", id);

/* ---------- MINISTRIES ---------- */
export const listMinistries = async () => { await authed(); const { data, error } = await supabase.from("ministries").select("*").is("deleted_at", null).order("sort"); if (error) throw error; return data || []; };
export const saveMinistry = (p) => upsertRow("ministries", p);
export const deleteMinistry = async (id, hard = false) => { await authed(); return hard ? hardDelete("ministries", id) : softDelete("ministries", id); };
export const restoreMinistry = (id) => restoreRow("ministries", id);

/* ---------- LEADERSHIP ---------- */
export const listLeadership = async () => { await authed(); const { data, error } = await supabase.from("leadership").select("*").is("deleted_at", null).order("sort"); if (error) throw error; return data || []; };
export const saveLeader = (p) => upsertRow("leadership", p);
export const deleteLeader = async (id, hard = false) => { await authed(); return hard ? hardDelete("leadership", id) : softDelete("leadership", id); };
export const restoreLeader = (id) => restoreRow("leadership", id);

/* ---------- INBOXES ---------- */
export const listContactMessages = async (filter = "all") => { await authed(); let q = supabase.from("contact_messages").select("*").order("created_at", { ascending: false }); if (filter !== "all" && filter !== "trash") q = q.eq("status", filter); const { data } = await q; return data || []; };
export const updateContactStatus = async (id, status) => { await authed(); const { error } = await supabase.from("contact_messages").update({ status }).eq("id", id); return { error: error?.message }; };
export const deleteContactMessage = async (id) => { await authed(); const { error } = await supabase.from("contact_messages").delete().eq("id", id); return { error: error?.message }; };
export const listPrayerRequests = async (filter = "all") => { await authed(); let q = supabase.from("prayer_requests").select("*").order("created_at", { ascending: false }); if (filter !== "all") q = q.eq("status", filter); const { data } = await q; return data || []; };
export const updatePrayerStatus = async (id, status) => { await authed(); const { error } = await supabase.from("prayer_requests").update({ status }).eq("id", id); return { error: error?.message }; };
export const deletePrayerRequest = async (id) => { await authed(); const { error } = await supabase.from("prayer_requests").delete().eq("id", id); return { error: error?.message }; };

/* ---------- PUBLIC FORM SUBMISSIONS ---------- */
export const submitContactMessage = async (p) => { if (!isCmsConfigured) return { error: "CMS not configured" }; const { error } = await supabase.from("contact_messages").insert({ ...p, status: "new" }); return { error: error?.message }; };
export const submitPrayerRequest = async (p) => { if (!isCmsConfigured) return { error: "CMS not configured" }; const { error } = await supabase.from("prayer_requests").insert({ ...p, status: "new" }); return { error: error?.message }; };
export const submitTestimony = async (p) => { if (!isCmsConfigured) return { error: "CMS not configured" }; const { error } = await supabase.from("testimonies").insert({ ...p, status: "pending" }); return { error: error?.message }; };

/* ---------- SETTINGS / SOCIAL / NAV / SECTIONS / CONTENT ---------- */
export const getSettings = async () => { await authed(); const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(); if (error) throw error; if (!data) throw new Error("Site settings row is missing."); return data; };
export const saveSettings = async (p) => {
  const role = await authed();
  if (!["super_admin", "content_admin"].includes(role)) return { error: `The ${role} role cannot edit General Settings. Ask a Super Admin to change your role.` };
  const { data, error } = await supabase.from("site_settings").update(p).eq("id", 1).select("id").maybeSingle();
  if (error) return { error: error.message };
  if (data) return { error: null };
  const { data: existing } = await supabase.from("site_settings").select("id").eq("id", 1).maybeSingle();
  return { error: existing ? "Your account could not update General Settings. Check its profile and database policies." : "Site settings row is missing." };
};
export const listSocialLinks = async () => { await authed(); const { data } = await supabase.from("social_links").select("*").order("sort"); return data || []; };
export const saveSocialLink = (p) => upsertRow("social_links", p);
export const deleteSocialLink = async (id) => { await authed(); const { error } = await supabase.from("social_links").delete().eq("id", id); return { error: error?.message }; };
export const listNavItems = async () => { await authed(); const { data } = await supabase.from("nav_items").select("*").order("sort"); return data || []; };
export const saveNavItem = (p) => upsertRow("nav_items", p);
export const deleteNavItem = async (id) => { await authed(); const { error } = await supabase.from("nav_items").delete().eq("id", id); return { error: error?.message }; };
export const listHomepageSections = async () => { await authed(); const { data } = await supabase.from("homepage_sections").select("*").order("sort"); return data || []; };
export const saveHomepageSection = (p) => upsertRow("homepage_sections", p);
/* ---------- MEDIA ---------- */
export const listMedia = async () => { await authed(); const { data } = await supabase.from("media").select("*").is("deleted_at", null).order("created_at", { ascending: false }); return data || []; };
export const saveMediaRecord = (p) => upsertRow("media", p);
export const deleteMediaRecord = async (id) => { await authed(); const { error } = await supabase.from("media").delete().eq("id", id); return { error: error?.message }; };
export const uploadMediaFile = async (file, folder = "") => {
  if (!isCmsConfigured) return { error: "CMS not configured" };
  const ext = file.name.split(".").pop();
  const path = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("church-media").upload(path, file, { upsert: false });
  if (error) return { error: error.message };
  const { data: urlData } = supabase.storage.from("church-media").getPublicUrl(path);
  return { path, url: urlData.publicUrl };
};

/* ---------- USERS ---------- */
export const listUsers = async () => { const r = await authed(); if (r !== "super_admin") throw new Error("Only super admins manage users"); const { data } = await supabase.from("profiles").select("*").order("created_at"); return data || []; };
export const updateUserRole = async (id, newRole) => { const r = await authed(); if (r !== "super_admin") throw new Error("Only super admins change roles"); const { error } = await supabase.from("profiles").update({ role: newRole }).eq("id", id); return { error: error?.message }; };

/* ---------- ACTIVITY / STATS ---------- */
export const listActivity = async (limit = 50) => { await authed(); const { data } = await supabase.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(limit); return data || []; };
export const getStats = async () => {
  if (!isCmsConfigured) return null;
  const out = await Promise.all([
    supabase.from("events").select("id", { count: "exact", head: true }),
    supabase.from("sermons").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("ministries").select("id", { count: "exact", head: true }).eq("published", true).is("deleted_at", null),
    supabase.from("gallery_albums").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("testimonies").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("contact_messages").select("id", { count: "exact", head: true }),
    supabase.from("prayer_requests").select("id", { count: "exact", head: true }),
  ]);
  const c = (r) => r.count || 0;
  return { events: c(out[0]), sermons: c(out[1]), ministries: c(out[2]), albums: c(out[3]), testimonies: c(out[4]), contacts: c(out[5]), prayers: c(out[6]) };
};
export const listSiteContent = async () => { await authed(); const { data } = await supabase.from("site_content").select("*").order("key"); return data || []; };
export const saveSiteContent = async (p) => { await authed(); const { error } = await supabase.from("site_content").upsert(p, { onConflict: "key" }); return { error: error?.message }; };
/* ---------- TESTIMONIES ---------- */
export const listTestimonies = async (filter = "all") => { await authed(); const { data } = await qByStatus("testimonies", filter); return data || []; };
export const saveTestimony = async (p) => { await authed(); const row = { ...p }; if (row.status === "published" && !row.published_at) row.published_at = new Date().toISOString(); return upsertRow("testimonies", row); };
export const deleteTestimony = async (id, hard = false) => { await authed(); return hard ? hardDelete("testimonies", id) : softDelete("testimonies", id); };
export const restoreTestimony = (id) => restoreRow("testimonies", id);

/* ---------- GALLERY ---------- */
export const listAlbums = async () => { await authed(); const { data, error } = await supabase.from("gallery_albums").select("*, gallery_images(*)").order("created_at", { ascending: false }); if (error) throw error; return data || []; };
export const saveAlbum = (p) => { const { gallery_images, ...album } = p; return upsertRow("gallery_albums", album); };
export const deleteAlbum = async (id, hard = false) => { await authed(); return hard ? hardDelete("gallery_albums", id) : softDelete("gallery_albums", id); };
export const saveImage = (p) => upsertRow("gallery_images", p);
export const deleteImage = async (id) => { await authed(); const { error } = await supabase.from("gallery_images").delete().eq("id", id); return { error: error?.message }; };
