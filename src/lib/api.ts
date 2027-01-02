import { supabase, localized, type I18nValue } from "./supabase";

export interface Puja {
  id: string;
  slug?: string;
  templeId?: string;
  title: string;
  templeName: string;
  location?: string;
  priceRupees: number;
  isFeatured: boolean;
  imageUrl?: string;
  description?: string;
  significance?: string;
  priestName?: string;
  durationStr?: string;
  offeringKind?: string;
  requiresSankalpa: boolean;
  requiresNakshatra: boolean;
  availableDays: number[];
  leadTimeDays: number;
}

export interface PujaBooking {
  id: string;
  pujaId: string;
  pujaTitle: string;
  templeName: string;
  amountRupees: number;
  sankalpaName: string;
  gotra?: string;
  nakshatra?: string;
  status: string;
  bookingDate: string;
  confirmationRef?: string;
  quantity: number;
}

export interface Temple {
  id: string;
  slug: string;
  name: string;
  deity?: string;
  description?: string;
  address?: string;
  imageUrl?: string;
  darshanTiming?: string;
  liveStreamUrl?: string;
  hasGaushala: boolean;
}

export interface Festival {
  id: string;
  slug: string;
  name: string;
  summary?: string;
  body?: string;
  monthHint?: string;
  imageUrl?: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  description?: string;
  templeName?: string;
  startsAt?: string;
  endsAt?: string;
  isFree: boolean;
  imageUrl?: string;
}

export interface LiveStream {
  id: string;
  title: string;
  url: string;
  provider: string;
  scheduleNote?: string;
  templeName?: string;
  templeImage?: string;
  featured: boolean;
}

export interface Mantra {
  id: string;
  slug: string;
  name: string;
  devanagari?: string;
  deity?: string;
  transliteration?: string;
  meaning: string;
  audioUrl?: string;
  featured: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body?: string;
  category?: string;
  level: string;
  coverImageUrl?: string;
  featured: boolean;
  publishedAt?: string;
}

export interface SevaCampaign {
  id: string;
  title: string;
  description?: string;
  goalRupees?: number;
  raisedRupees?: number;
  imageUrl?: string;
  gaushalaId?: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  city: string;
  gotra: string;
  nakshatra: string;
  phone: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  gotra?: string;
  nakshatra?: string;
}

const BOOKING_ERRORS: Record<string, string> = {
  not_authenticated: "Please sign in to complete this booking.",
  offering_not_found: "This offering is no longer available.",
  invalid_quantity: "Please choose between 1 and 20 offerings.",
  date_required: "Please select a booking date.",
  temple_unavailable: "This temple is not accepting bookings right now.",
  date_too_soon: "This offering requires more advance notice.",
  date_unavailable: "This offering is not performed on the selected day.",
  slot_full: "All slots are full for this date. Please choose another date.",
  sankalpa_required: "Please enter the devotee name for Sankalpa.",
  nakshatra_required: "Please enter the devotee Nakshatra (birth star).",
};

function friendlyError(err: unknown, fallback: string): string {
  const msg =
    err && typeof err === "object" && "message" in err
      ? String((err as { message: unknown }).message)
      : "";
  for (const [code, text] of Object.entries(BOOKING_ERRORS)) {
    if (msg.includes(code)) return text;
  }
  return msg || fallback;
}

interface RawPujaRow {
  id: string;
  slug?: string;
  temple_id?: string;
  name?: string;
  name_i18n?: I18nValue;
  description_i18n?: I18nValue;
  significance_i18n?: I18nValue;
  price?: number | string;
  image_url?: string;
  popular?: boolean;
  priest_name?: string;
  duration_min?: number;
  offering_kind?: string;
  requires_sankalpa?: boolean;
  requires_nakshatra?: boolean;
  available_days?: number[];
  lead_time_days?: number;
  temples?: { name?: string; address?: string } | null;
}

function mapPuja(row: RawPujaRow): Puja {
  return {
    id: row.id,
    slug: row.slug,
    templeId: row.temple_id,
    title: row.name || localized(row.name_i18n ?? null),
    templeName: row.temples?.name || "Sacred Temple",
    location: row.temples?.address || undefined,
    priceRupees: Number(row.price || 0) / 100,
    isFeatured: Boolean(row.popular),
    imageUrl: row.image_url || undefined,
    description: localized(row.description_i18n ?? null) || undefined,
    significance: localized(row.significance_i18n ?? null) || undefined,
    priestName: row.priest_name || undefined,
    durationStr: row.duration_min ? `${row.duration_min} mins` : undefined,
    offeringKind: row.offering_kind || "special",
    requiresSankalpa: Boolean(row.requires_sankalpa),
    requiresNakshatra: Boolean(row.requires_nakshatra),
    availableDays: Array.isArray(row.available_days)
      ? row.available_days
      : [0, 1, 2, 3, 4, 5, 6],
    leadTimeDays: row.lead_time_days ?? 0,
  };
}

export async function getPujas(
  offeringKind?: string,
  search?: string
): Promise<Puja[]> {
  let q = supabase
    .from("puja_offerings")
    .select(
      "id,slug,temple_id,name,name_i18n,description_i18n,significance_i18n,price,image_url,popular,priest_name,duration_min,offering_kind,requires_sankalpa,requires_nakshatra,available_days,lead_time_days,temples(name,address)"
    )
    .eq("status", "published")
    .order("popular", { ascending: false });

  if (offeringKind && offeringKind !== "all") {
    q = q.eq("offering_kind", offeringKind);
  }
  if (search && search.trim()) {
    q = q.ilike("name", `%${search.trim()}%`);
  }

  const { data, error } = await q;
  if (error) throw error;
  return ((data ?? []) as RawPujaRow[]).map(mapPuja);
}

export async function createPujaBooking(input: {
  pujaId: string;
  bookingDate: string;
  sankalpaName: string;
  gotra?: string;
  nakshatra?: string;
  quantity?: number;
  notes?: string;
  prasadam?: "none" | "collect" | "post";
}): Promise<{
  bookingId: string;
  confirmationRef?: string;
  status?: string;
  amountRupees?: number;
}> {
  const { data, error } = await supabase.rpc("create_puja_booking", {
    p_offering_id: input.pujaId,
    p_booking_date: input.bookingDate,
    p_quantity: input.quantity ?? 1,
    p_sankalpa: {
      devotee_name: input.sankalpaName,
      gotra: input.gotra || null,
      nakshatra: input.nakshatra || null,
    },
    p_family_member_ids: [],
    p_notes: input.notes || null,
    p_prasadam: input.prasadam ?? "post",
  });
  if (error) {
    throw new Error(
      friendlyError(error, "Could not complete booking. Please try again.")
    );
  }
  const row = data as {
    id?: string;
    confirmation_ref?: string;
    status?: string;
    amount?: number;
  } | null;
  return {
    bookingId: row?.id || "pending",
    confirmationRef: row?.confirmation_ref || undefined,
    status: row?.status || undefined,
    amountRupees: row?.amount != null ? Number(row.amount) / 100 : undefined,
  };
}

export async function getMyBookings(): Promise<PujaBooking[]> {
  const { data, error } = await supabase
    .from("puja_bookings")
    .select(
      "id,offering_id,booking_date,quantity,amount,status,sankalpa,confirmation_ref,puja_offerings(name),temples(name)"
    )
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((row) => {
    const r = row as {
      id: string;
      offering_id: string;
      booking_date: string;
      quantity: number;
      amount: number;
      status: string;
      confirmation_ref?: string;
      sankalpa?: {
        devotee_name?: string;
        name?: string;
        gotra?: string;
        nakshatra?: string;
      } | null;
      puja_offerings?: { name?: string } | null;
      temples?: { name?: string } | null;
    };
    return {
      id: r.id,
      pujaId: r.offering_id,
      pujaTitle: r.puja_offerings?.name || "Puja Offering",
      templeName: r.temples?.name || "Sacred Temple",
      amountRupees: Number(r.amount || 0) / 100,
      sankalpaName: r.sankalpa?.devotee_name || r.sankalpa?.name || "",
      gotra: r.sankalpa?.gotra,
      nakshatra: r.sankalpa?.nakshatra,
      status: r.status,
      bookingDate: r.booking_date,
      confirmationRef: r.confirmation_ref,
      quantity: r.quantity || 1,
    };
  });
}

export async function getTemples(): Promise<Temple[]> {
  const { data, error } = await supabase
    .from("temples")
    .select(
      "id,slug,name,name_i18n,deity_i18n,description_i18n,address,cover_image_url,live_stream_url,timings,has_gaushala"
    )
    .eq("status", "published")
    .order("name");
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      name?: string;
      name_i18n?: I18nValue;
      deity_i18n?: I18nValue;
      description_i18n?: I18nValue;
      address?: string;
      cover_image_url?: string;
      live_stream_url?: string;
      timings?: unknown;
      has_gaushala?: boolean;
    };
    let timing: string | undefined;
    if (typeof row.timings === "string") timing = row.timings;
    else if (row.timings && typeof row.timings === "object") {
      const obj = row.timings as Record<string, unknown>;
      if (typeof obj.darshan === "string") timing = obj.darshan;
      else if (typeof obj.morning === "string") timing = obj.morning;
    }
    return {
      id: row.id,
      slug: row.slug,
      name: row.name || localized(row.name_i18n ?? null),
      deity: localized(row.deity_i18n ?? null) || undefined,
      description: localized(row.description_i18n ?? null) || undefined,
      address: row.address || undefined,
      imageUrl: row.cover_image_url || undefined,
      liveStreamUrl: row.live_stream_url || undefined,
      darshanTiming: timing,
      hasGaushala: Boolean(row.has_gaushala),
    };
  });
}

export async function getFestivals(): Promise<Festival[]> {
  const { data, error } = await supabase
    .from("festivals")
    .select("id,slug,name,name_i18n,summary_i18n,body_i18n,month_hint,image_url")
    .eq("status", "published")
    .order("name");
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      name?: string;
      name_i18n?: I18nValue;
      summary_i18n?: I18nValue;
      body_i18n?: I18nValue;
      month_hint?: string;
      image_url?: string;
    };
    return {
      id: row.id,
      slug: row.slug,
      name: row.name || localized(row.name_i18n ?? null),
      summary: localized(row.summary_i18n ?? null) || undefined,
      body: localized(row.body_i18n ?? null) || undefined,
      monthHint: row.month_hint || undefined,
      imageUrl: row.image_url || undefined,
    };
  });
}

export async function getEvents(): Promise<EventItem[]> {
  const { data, error } = await supabase
    .from("events")
    .select(
      "id,slug,title,title_i18n,description_i18n,starts_at,ends_at,is_free,image_url,temples(name)"
    )
    .eq("status", "published")
    .order("starts_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      title?: string;
      title_i18n?: I18nValue;
      description_i18n?: I18nValue;
      starts_at?: string;
      ends_at?: string;
      is_free?: boolean;
      image_url?: string;
      temples?: { name?: string } | null;
    };
    return {
      id: row.id,
      slug: row.slug,
      title: row.title || localized(row.title_i18n ?? null),
      description: localized(row.description_i18n ?? null) || undefined,
      templeName: row.temples?.name || undefined,
      startsAt: row.starts_at || undefined,
      endsAt: row.ends_at || undefined,
      isFree: Boolean(row.is_free),
      imageUrl: row.image_url || undefined,
    };
  });
}

export async function getLiveStreams(): Promise<LiveStream[]> {
  const { data, error } = await supabase
    .from("live_streams")
    .select("id,title,url,provider,schedule_note,featured,temples(name,cover_image_url)")
    .eq("status", "published")
    .order("featured", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      title: string;
      url: string;
      provider: string;
      schedule_note?: string;
      featured?: boolean;
      temples?: { name?: string; cover_image_url?: string } | null;
    };
    return {
      id: row.id,
      title: row.title,
      url: row.url,
      provider: row.provider || "website",
      scheduleNote: row.schedule_note || undefined,
      featured: Boolean(row.featured),
      templeName: row.temples?.name || undefined,
      templeImage: row.temples?.cover_image_url || undefined,
    };
  });
}

export async function getMantras(): Promise<Mantra[]> {
  const { data, error } = await supabase
    .from("mantras")
    .select(
      "id,slug,name,name_devanagari,deity,transliteration,meaning_i18n,audio_url,featured"
    )
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("name");
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      name: string;
      name_devanagari?: string;
      deity?: string;
      transliteration?: string;
      meaning_i18n?: I18nValue;
      audio_url?: string;
      featured?: boolean;
    };
    return {
      id: row.id,
      slug: row.slug,
      name: row.name,
      devanagari: row.name_devanagari || undefined,
      deity: row.deity || undefined,
      transliteration: row.transliteration || undefined,
      meaning: localized(row.meaning_i18n ?? null),
      audioUrl: row.audio_url || undefined,
      featured: Boolean(row.featured),
    };
  });
}

export async function getArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select(
      "id,slug,title_i18n,excerpt_i18n,body_i18n,level,category,cover_image_url,featured,published_at"
    )
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      title_i18n?: I18nValue;
      excerpt_i18n?: I18nValue;
      body_i18n?: I18nValue;
      level?: string;
      category?: string;
      cover_image_url?: string;
      featured?: boolean;
      published_at?: string;
    };
    return {
      id: row.id,
      slug: row.slug,
      title: localized(row.title_i18n ?? null),
      excerpt: localized(row.excerpt_i18n ?? null),
      body: localized(row.body_i18n ?? null) || undefined,
      category: row.category || "Dharmik Gyan",
      level: row.level || "beginner",
      coverImageUrl: row.cover_image_url || undefined,
      featured: Boolean(row.featured),
      publishedAt: row.published_at || undefined,
    };
  });
}

export async function getSevaCampaigns(): Promise<SevaCampaign[]> {
  const { data, error } = await supabase
    .from("seva_campaigns")
    .select(
      "id,title,title_i18n,description_i18n,goal_amount,raised_amount,image_url,gaushala_id"
    )
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("created_at");
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      title?: string;
      title_i18n?: I18nValue;
      description_i18n?: I18nValue;
      goal_amount?: number;
      raised_amount?: number;
      image_url?: string;
      gaushala_id?: string;
    };
    return {
      id: row.id,
      title: row.title || localized(row.title_i18n ?? null),
      description: localized(row.description_i18n ?? null) || undefined,
      goalRupees:
        row.goal_amount != null ? Number(row.goal_amount) / 100 : undefined,
      raisedRupees:
        row.raised_amount != null ? Number(row.raised_amount) / 100 : undefined,
      imageUrl: row.image_url || undefined,
      gaushalaId: row.gaushala_id || undefined,
    };
  });
}

export async function createBhetContribution(input: {
  amountRupees: number;
  campaignId: string;
  gaushalaId?: string;
  message?: string;
}): Promise<{ id: string; status?: string }> {
  const { data, error } = await supabase.rpc("create_contribution", {
    p_amount: Math.max(1000, Math.round(input.amountRupees * 100)),
    p_campaign_id: input.campaignId,
    p_gaushala_id: input.gaushalaId || null,
    p_animal_id: null,
    p_message: input.message || null,
    p_is_anonymous: false,
  });
  if (error) {
    throw new Error(
      friendlyError(error, "Could not record Bhet offering. Please sign in and try again.")
    );
  }
  const row = data as { id?: string; status?: string } | null;
  return { id: row?.id || "pending", status: row?.status };
}

export async function getMyProfile(): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id,display_name,city,gotra,nakshatra,phone,birth_date,birth_time,birth_place"
    )
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const r = data as {
    id: string;
    display_name?: string;
    city?: string;
    gotra?: string;
    nakshatra?: string;
    phone?: string;
    birth_date?: string;
    birth_time?: string;
    birth_place?: string;
  };
  return {
    id: r.id,
    displayName: r.display_name || "",
    city: r.city || "",
    gotra: r.gotra || "",
    nakshatra: r.nakshatra || "",
    phone: r.phone || "",
    birthDate: r.birth_date || "",
    birthTime: r.birth_time || "",
    birthPlace: r.birth_place || "",
  };
}

export async function updateMyProfile(
  userId: string,
  updates: Partial<Omit<UserProfile, "id">>
): Promise<void> {
  const payload: Record<string, string | null> = {};
  if (updates.displayName !== undefined) payload.display_name = updates.displayName || null;
  if (updates.city !== undefined) payload.city = updates.city || null;
  if (updates.gotra !== undefined) payload.gotra = updates.gotra || null;
  if (updates.nakshatra !== undefined) payload.nakshatra = updates.nakshatra || null;
  if (updates.phone !== undefined) payload.phone = updates.phone || null;
  if (updates.birthDate !== undefined) payload.birth_date = updates.birthDate || null;
  if (updates.birthTime !== undefined) payload.birth_time = updates.birthTime || null;
  if (updates.birthPlace !== undefined) payload.birth_place = updates.birthPlace || null;

  const { error } = await supabase.from("profiles").update(payload).eq("id", userId);
  if (error) throw error;
}

export async function getFamilyMembers(): Promise<FamilyMember[]> {
  const { data, error } = await supabase
    .from("family_members")
    .select("id,name,relation,gotra,nakshatra")
    .order("created_at");
  if (error) throw error;
  return (data ?? []) as FamilyMember[];
}

export async function addFamilyMember(member: {
  name: string;
  relation: string;
  gotra?: string;
  nakshatra?: string;
}): Promise<FamilyMember> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please sign in to add family members.");

  const { data, error } = await supabase
    .from("family_members")
    .insert({
      user_id: user.id,
      name: member.name,
      relation: member.relation,
      gotra: member.gotra || null,
      nakshatra: member.nakshatra || null,
    })
    .select("id,name,relation,gotra,nakshatra")
    .single();
  if (error) throw error;
  return data as FamilyMember;
}

export interface StoreOrderRecord {
  id: string;
  orderRef: string;
  customerName: string;
  phone: string;
  address: string;
  items: { name: string; qty: number; priceRupees: number }[];
  totalRupees: number;
  status: string;
  createdAt: string;
}

export async function getMyStoreOrders(): Promise<StoreOrderRecord[]> {
  const { data, error } = await supabase
    .from("pratha_store_orders")
    .select("id,order_ref,customer_name,phone,address,items,total_paise,status,created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      order_ref: string;
      customer_name: string;
      phone: string;
      address: string;
      items: { name: string; qty: number; priceRupees: number }[];
      total_paise: number;
      status: string;
      created_at: string;
    };
    return {
      id: row.id,
      orderRef: row.order_ref,
      customerName: row.customer_name,
      phone: row.phone,
      address: row.address,
      items: Array.isArray(row.items) ? row.items : [],
      totalRupees: Number(row.total_paise || 0) / 100,
      status: row.status,
      createdAt: row.created_at,
    };
  });
}

export async function createStoreOrder(input: {
  orderRef: string;
  customerName: string;
  phone: string;
  address: string;
  items: { name: string; qty: number; priceRupees: number }[];
  totalRupees: number;
}): Promise<StoreOrderRecord> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please sign in to place a Siddha Store order.");

  const { data, error } = await supabase
    .from("pratha_store_orders")
    .insert({
      order_ref: input.orderRef,
      user_id: user.id,
      customer_name: input.customerName,
      phone: input.phone,
      address: input.address,
      items: input.items,
      total_paise: Math.max(100, Math.round(input.totalRupees * 100)),
      status: "pending_payment",
    })
    .select("id,order_ref,customer_name,phone,address,items,total_paise,status,created_at")
    .single();
  if (error) throw error;
  const row = data as {
    id: string;
    order_ref: string;
    customer_name: string;
    phone: string;
    address: string;
    items: { name: string; qty: number; priceRupees: number }[];
    total_paise: number;
    status: string;
    created_at: string;
  };
  return {
    id: row.id,
    orderRef: row.order_ref,
    customerName: row.customer_name,
    phone: row.phone,
    address: row.address,
    items: Array.isArray(row.items) ? row.items : [],
    totalRupees: Number(row.total_paise || 0) / 100,
    status: row.status,
    createdAt: row.created_at,
  };
}

export interface LiveStoreProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  priceRupees: number;
  badge?: string;
  imageUrl?: string;
  stockCount: number;
  featured: boolean;
}

export async function getStoreProducts(): Promise<LiveStoreProduct[]> {
  const { data, error } = await supabase
    .from("pratha_store_products")
    .select(
      "id,slug,name,category,description,price_paise,badge,image_url,stock_count,featured"
    )
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      name: string;
      category: string;
      description: string;
      price_paise: number;
      badge?: string | null;
      image_url?: string | null;
      stock_count: number;
      featured: boolean;
    };
    return {
      id: row.id,
      slug: row.slug,
      name: row.name,
      category: row.category,
      description: row.description,
      priceRupees: Number(row.price_paise || 0) / 100,
      badge: row.badge || undefined,
      imageUrl: row.image_url || undefined,
      stockCount: row.stock_count ?? 0,
      featured: Boolean(row.featured),
    };
  });
}

export interface ChadhavaItem {
  id: string;
  slug: string;
  title: string;
  templeId?: string;
  templeLabel: string;
  description: string;
  benefitTag?: string;
  priceRupees: number;
  imageUrl?: string;
  featured: boolean;
}

export interface ChadhavaOrderRecord {
  id: string;
  orderRef: string;
  itemId: string;
  itemTitle?: string;
  devoteeName: string;
  gotra?: string;
  prayerNote?: string;
  offeringDate: string;
  amountRupees: number;
  status: string;
  createdAt: string;
}

export async function getChadhavaItems(): Promise<ChadhavaItem[]> {
  const { data, error } = await supabase
    .from("pratha_chadhava_items")
    .select(
      "id,slug,title,temple_id,temple_label,description,benefit_tag,price_paise,image_url,featured"
    )
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      slug: string;
      title: string;
      temple_id?: string | null;
      temple_label: string;
      description: string;
      benefit_tag?: string | null;
      price_paise: number;
      image_url?: string | null;
      featured: boolean;
    };
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      templeId: row.temple_id || undefined,
      templeLabel: row.temple_label,
      description: row.description,
      benefitTag: row.benefit_tag || undefined,
      priceRupees: Number(row.price_paise || 0) / 100,
      imageUrl: row.image_url || undefined,
      featured: Boolean(row.featured),
    };
  });
}

export async function getMyChadhavaOrders(): Promise<ChadhavaOrderRecord[]> {
  const { data, error } = await supabase
    .from("pratha_chadhava_orders")
    .select(
      "id,order_ref,item_id,devotee_name,gotra,prayer_note,offering_date,amount_paise,status,created_at,pratha_chadhava_items(title)"
    )
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => {
    const row = r as {
      id: string;
      order_ref: string;
      item_id: string;
      devotee_name: string;
      gotra?: string | null;
      prayer_note?: string | null;
      offering_date: string;
      amount_paise: number;
      status: string;
      created_at: string;
      pratha_chadhava_items?: { title?: string } | null;
    };
    return {
      id: row.id,
      orderRef: row.order_ref,
      itemId: row.item_id,
      itemTitle: row.pratha_chadhava_items?.title || "Chadhava Offering",
      devoteeName: row.devotee_name,
      gotra: row.gotra || undefined,
      prayerNote: row.prayer_note || undefined,
      offeringDate: row.offering_date,
      amountRupees: Number(row.amount_paise || 0) / 100,
      status: row.status,
      createdAt: row.created_at,
    };
  });
}

export async function createChadhavaOrder(input: {
  orderRef: string;
  itemId: string;
  devoteeName: string;
  gotra?: string;
  prayerNote?: string;
  offeringDate: string;
  amountRupees: number;
}): Promise<ChadhavaOrderRecord> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please sign in to place a Chadhava offering.");

  const { data, error } = await supabase
    .from("pratha_chadhava_orders")
    .insert({
      order_ref: input.orderRef,
      user_id: user.id,
      item_id: input.itemId,
      devotee_name: input.devoteeName,
      gotra: input.gotra || null,
      prayer_note: input.prayerNote || null,
      offering_date: input.offeringDate,
      amount_paise: Math.max(100, Math.round(input.amountRupees * 100)),
      status: "pending_payment",
    })
    .select(
      "id,order_ref,item_id,devotee_name,gotra,prayer_note,offering_date,amount_paise,status,created_at,pratha_chadhava_items(title)"
    )
    .single();
  if (error) throw error;
  const row = data as {
    id: string;
    order_ref: string;
    item_id: string;
    devotee_name: string;
    gotra?: string | null;
    prayer_note?: string | null;
    offering_date: string;
    amount_paise: number;
    status: string;
    created_at: string;
    pratha_chadhava_items?: { title?: string } | null;
  };
  return {
    id: row.id,
    orderRef: row.order_ref,
    itemId: row.item_id,
    itemTitle: row.pratha_chadhava_items?.title || "Chadhava Offering",
    devoteeName: row.devotee_name,
    gotra: row.gotra || undefined,
    prayerNote: row.prayer_note || undefined,
    offeringDate: row.offering_date,
    amountRupees: Number(row.amount_paise || 0) / 100,
    status: row.status,
    createdAt: row.created_at,
  };
}
