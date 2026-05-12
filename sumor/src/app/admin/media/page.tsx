'use client';
import { useState, useEffect, useRef } from 'react';
import { Upload, Trash2, X, Image as ImageIcon, Film, Loader2, Copy, Play } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

interface MediaItem { id: string; url: string; key: string; type: string; category: string; filename: string | null; uploadedAt: string; }

const CATEGORIES = ['general', 'hero', 'services', 'portfolio', 'gallery', 'reviews'];

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterType, setFilterType] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = async () => {
    try {
      const params = new URLSearchParams();
      if (filterCategory) params.set('category', filterCategory);
      const res = await fetch('/api/media?' + params);
      const data = await res.json();
      setMedia(data.media || []);
    } catch { toast.error('Failed to load media'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchMedia(); }, [filterCategory]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || !files.length) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', selectedCategory);
        const res = await fetch('/api/media', { method: 'POST', body: formData });
        if (res.ok) { const { media: m } = await res.json(); setMedia(prev => [m, ...prev]); toast.success(`${file.name} uploaded`); }
        else { const e = await res.json(); toast.error(e.message || `Failed: ${file.name}`); }
      } catch { toast.error(`Error: ${file.name}`); }
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this file?')) return;
    const res = await fetch('/api/media', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    if (res.ok) { toast.success('Deleted'); setMedia(p => p.filter(m => m.id !== id)); }
  };

  const copyUrl = (url: string) => { navigator.clipboard.writeText(url); toast.success('URL copied!'); };

  const displayed = filterType ? media.filter(m => m.type === filterType) : media;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="font-serif text-3xl text-charcoal">Media Library</h1><p className="text-stone-400 text-sm mt-1">{media.length} files · Images, GIFs & Videos</p></div>
        <div className="flex gap-3 items-center flex-wrap">
          <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="px-3 py-2.5 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 bg-white">
            {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
          </select>
          <button onClick={() => fileInputRef.current?.click()} disabled={uploading}
            className="flex items-center gap-2 px-5 py-2.5 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors disabled:opacity-50">
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
          <input ref={fileInputRef} type="file" multiple accept="image/*,image/gif,video/mp4,video/webm" className="hidden" onChange={e => handleUpload(e.target.files)} />
        </div>
      </div>

      {/* Dropzone */}
      <div className="border-2 border-dashed border-stone-200 hover:border-gold-400 rounded-xl p-8 text-center mb-6 cursor-pointer transition-colors"
        onClick={() => fileInputRef.current?.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault(); handleUpload(e.dataTransfer.files); }}>
        <Upload className="mx-auto text-stone-300 mb-3" size={28} />
        <p className="text-stone-400 text-sm">Drop images, GIFs or videos here · or click to upload</p>
        <p className="text-stone-300 text-xs mt-1">Images/GIFs up to 10MB · Videos (MP4) up to 100MB</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {[{ key: '', label: 'All Files' }, { key: 'image', label: '🖼 Images' }, { key: 'gif', label: '🎞 GIFs' }, { key: 'video', label: '🎬 Videos' }].map(f => (
          <button key={f.key} onClick={() => setFilterType(f.key)}
            className={`px-4 py-1.5 text-xs rounded-full border transition-colors ${filterType === f.key ? 'bg-charcoal text-white border-charcoal' : 'border-stone-200 text-stone-500 hover:border-stone-400'}`}>
            {f.label}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setFilterCategory(filterCategory === c ? '' : c)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${filterCategory === c ? 'bg-stone-700 text-white border-stone-700' : 'border-stone-200 text-stone-400 hover:border-stone-400'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">{[1,2,3,4,5,6,7,8,9,10].map(i => <div key={i} className="h-36 skeleton rounded-xl" />)}</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {displayed.map(item => (
            <div key={item.id} className="group relative bg-stone-100 rounded-xl overflow-hidden aspect-square">
              {item.type === 'video' ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-stone-800 gap-2">
                  <Play size={24} className="text-stone-400" />
                  <span className="text-stone-400 text-xs font-sans px-2 text-center truncate w-full">{item.filename || 'video.mp4'}</span>
                </div>
              ) : (
                <img src={item.url} alt="" className="w-full h-full object-cover" />
              )}
              {/* Type badge */}
              <div className={`absolute top-2 left-2 text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded ${item.type === 'video' ? 'bg-gold-500 text-white' : item.type === 'gif' ? 'bg-purple-500 text-white' : 'bg-black/50 text-white'}`}>
                {item.type}
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button onClick={() => copyUrl(item.url)} className="p-2 bg-white rounded-lg text-charcoal hover:bg-gold-500 hover:text-white transition-colors" title="Copy URL">
                  <Copy size={13} />
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                <span className="text-white text-[9px] font-sans">{item.category}</span>
              </div>
            </div>
          ))}
          {displayed.length === 0 && (
            <div className="col-span-5 text-center py-20 text-stone-400">
              <ImageIcon size={36} className="mx-auto mb-4 opacity-30" />
              <p>No media uploaded yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
