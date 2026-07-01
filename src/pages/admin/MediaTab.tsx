import React, { useMemo, useRef, useState } from 'react';
import { Image as ImageIcon, Link2, Upload, RotateCcw, Check, Search, ShieldAlert, AlertCircle } from 'lucide-react';
import {
  SITE_IMAGE_FIELDS,
  getDefaultImage,
  resetAllSiteImages,
  resetSiteImage,
  setSiteImage,
  useSiteImageOverrides,
  type SiteImageField,
} from '@/src/lib/siteImages';
import type { SiteImageKey } from '@/src/lib/images';

interface MediaTabProps {
  currentRole: string;
}

const MAX_UPLOAD_BYTES = 1_500_000; // ~1.5MB — keeps localStorage within quota

export default function MediaTab({ currentRole }: MediaTabProps) {
  const overrides = useSiteImageOverrides();
  const [searchTerm, setSearchTerm] = useState('');
  const [drafts, setDrafts] = useState<Partial<Record<SiteImageKey, string>>>({});
  const [savedKey, setSavedKey] = useState<SiteImageKey | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});

  const isReadOnly = currentRole === 'Read-Only User';

  const groups = useMemo<{ group: string; fields: SiteImageField[] }[]>(() => {
    const term = searchTerm.trim().toLowerCase();
    const filtered = SITE_IMAGE_FIELDS.filter(
      (f) =>
        !term ||
        f.label.toLowerCase().includes(term) ||
        f.group.toLowerCase().includes(term) ||
        f.key.toLowerCase().includes(term)
    );
    const order: string[] = [];
    const map = new Map<string, SiteImageField[]>();
    for (const field of filtered) {
      if (!map.has(field.group)) {
        map.set(field.group, []);
        order.push(field.group);
      }
      map.get(field.group)!.push(field);
    }
    return order.map((group) => ({ group, fields: map.get(group)! }));
  }, [searchTerm]);

  const overrideCount = Object.keys(overrides).length;

  const flashSaved = (key: SiteImageKey) => {
    setSavedKey(key);
    setTimeout(() => setSavedKey((k) => (k === key ? null : k)), 1800);
  };

  const handleSaveUrl = (key: SiteImageKey) => {
    if (isReadOnly) return;
    const value = (drafts[key] ?? '').trim();
    if (!value) return;
    setSiteImage(key, value);
    setDrafts((d) => ({ ...d, [key]: undefined }));
    flashSaved(key);
  };

  const handleReset = (key: SiteImageKey) => {
    if (isReadOnly) return;
    resetSiteImage(key);
    setDrafts((d) => ({ ...d, [key]: undefined }));
  };

  const handleUpload = (key: SiteImageKey, file: File | undefined) => {
    if (isReadOnly || !file) return;
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError('Image is too large. Use an image under 1.5MB or paste a hosted URL instead.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setSiteImage(key, String(reader.result));
      flashSaved(key);
    };
    reader.onerror = () => setError('Failed to read the selected file.');
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif font-bold italic text-white flex items-center gap-2">
            <ImageIcon size={18} className="text-[#D4AF37]" /> Site Media Library
          </h2>
          <p className="text-xs text-white/40 mt-1">
            Replace any image shown on the public website. Changes apply instantly.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] bg-[#D4AF37]/5 border border-[#D4AF37]/20 px-3 py-1.5 rounded-md">
            {overrideCount} customized
          </span>
          {!isReadOnly && overrideCount > 0 && (
            <button
              onClick={() => resetAllSiteImages()}
              className="flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 bg-red-500/5 border border-red-500/15 hover:border-red-500/30 px-3 py-1.5 rounded-md transition-all"
            >
              <RotateCcw size={12} /> Reset all
            </button>
          )}
        </div>
      </div>

      {isReadOnly && (
        <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs rounded-lg flex items-center gap-2">
          <ShieldAlert size={16} /> Read-only access — image editing is disabled for your role.
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg flex items-center gap-2">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" size={15} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search images…"
          className="w-full bg-white/[0.03] border border-white/10 rounded-lg py-2.5 pl-10 pr-3 text-sm text-white outline-none focus:border-[#D4AF37]/50"
        />
      </div>

      {groups.map(({ group, fields }) => (
        <div key={group} className="space-y-4">
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold font-mono">{group}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {fields.map((field) => {
              const current = overrides[field.key] || getDefaultImage(field.key);
              const isCustom = !!overrides[field.key];
              const draft = drafts[field.key] ?? '';
              return (
                <div key={field.key} className="luxury-card p-4 border-white/5 rounded-2xl space-y-3">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/5 bg-black/40">
                    <img src={current} alt={field.label} className="w-full h-full object-cover" />
                    {isCustom && (
                      <span className="absolute top-2 left-2 text-[8px] uppercase tracking-widest font-bold text-black bg-[#D4AF37] px-2 py-0.5 rounded">
                        Custom
                      </span>
                    )}
                    {savedKey === field.key && (
                      <span className="absolute top-2 right-2 text-[8px] uppercase tracking-widest font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded flex items-center gap-1">
                        <Check size={10} /> Saved
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white/90">{field.label}</p>
                    <p className="text-[10px] text-white/30 font-mono">{field.key}</p>
                  </div>

                  {!isReadOnly && (
                    <div className="space-y-2">
                      <div className="relative">
                        <Link2 className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/25" size={13} />
                        <input
                          type="url"
                          value={draft}
                          onChange={(e) => setDrafts((d) => ({ ...d, [field.key]: e.target.value }))}
                          onKeyDown={(e) => e.key === 'Enter' && handleSaveUrl(field.key)}
                          placeholder="Paste image URL…"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-lg py-2 pl-8 pr-3 text-xs text-white outline-none focus:border-[#D4AF37]/50"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSaveUrl(field.key)}
                          disabled={!draft.trim()}
                          className="flex-1 btn-gold !py-2 !text-[10px] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Save URL
                        </button>
                        <button
                          onClick={() => fileInputs.current[field.key]?.click()}
                          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/[0.03] border border-white/10 hover:border-[#D4AF37]/30 rounded-lg text-[10px] uppercase tracking-wider font-bold text-white/60 hover:text-white transition-all"
                        >
                          <Upload size={12} /> Upload
                        </button>
                        <input
                          ref={(el) => {
                            fileInputs.current[field.key] = el;
                          }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            handleUpload(field.key, e.target.files?.[0]);
                            e.target.value = '';
                          }}
                        />
                        {isCustom && (
                          <button
                            onClick={() => handleReset(field.key)}
                            title="Reset to default"
                            className="flex items-center justify-center px-3 py-2 bg-red-500/5 border border-red-500/15 hover:border-red-500/30 rounded-lg text-red-400 hover:text-red-300 transition-all"
                          >
                            <RotateCcw size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {groups.length === 0 && (
        <div className="py-16 text-center text-white/20 italic font-serif text-sm">
          No images match your search.
        </div>
      )}
    </div>
  );
}
