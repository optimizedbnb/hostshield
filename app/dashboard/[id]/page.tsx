'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Shield, ArrowLeft, Plus, Trash2, Camera, Upload,
  AlertTriangle, Package, Home, X, ChevronDown, ChevronUp,
  Star, Film, Check
} from 'lucide-react';
import { v4 as uuid } from 'uuid';
import { Inspection, Room, Damage, InventoryItem, MediaFile, ConditionRating, DamageSeverity } from '@/lib/types';
import { getInspection, saveInspection } from '@/lib/storage';

const CONDITION_OPTIONS = [1, 2, 3, 4, 5] as ConditionRating[];
const CONDITION_LABEL: Record<number, string> = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' };
const CONDITION_COLOR: Record<number, string> = {
  1: 'bg-red-100 text-red-700',
  2: 'bg-orange-100 text-orange-700',
  3: 'bg-yellow-100 text-yellow-700',
  4: 'bg-blue-100 text-blue-700',
  5: 'bg-green-100 text-green-700',
};
const SEVERITY_COLOR: Record<DamageSeverity, string> = {
  Minor: 'bg-yellow-100 text-yellow-700',
  Moderate: 'bg-orange-100 text-orange-700',
  Severe: 'bg-red-100 text-red-700',
};

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function ConditionStars({ value, onChange }: { value: ConditionRating; onChange: (v: ConditionRating) => void }) {
  return (
    <div className="flex gap-1">
      {CONDITION_OPTIONS.map(n => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
            n <= value ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

function MediaUploader({ label, files, onAdd, onRemove }: {
  label: string;
  files: MediaFile[];
  onAdd: (files: MediaFile[]) => void;
  onRemove: (id: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const processFiles = useCallback(async (fileList: FileList) => {
    setUploading(true);
    const results: MediaFile[] = [];
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) continue;
      if (file.size > 20 * 1024 * 1024) {
        alert(`${file.name} is too large (max 20MB)`);
        continue;
      }
      const dataUrl = await fileToDataUrl(file);
      results.push({
        id: uuid(),
        name: file.name,
        type: file.type.startsWith('video/') ? 'video' : 'photo',
        dataUrl,
        size: file.size,
        uploadedAt: new Date().toISOString(),
      });
    }
    onAdd(results);
    setUploading(false);
  }, [onAdd]);

  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-2">{label}</label>
      <div
        className={`upload-zone rounded-xl p-4 text-center cursor-pointer ${dragging ? 'drag-over' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); processFiles(e.dataTransfer.files); }}
      >
        <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
        <p className="text-xs text-slate-500">{uploading ? 'Processing…' : 'Drop photos/videos or click to upload'}</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={e => e.target.files && processFiles(e.target.files)}
        />
      </div>
      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mt-3">
          {files.map(f => (
            <div key={f.id} className="relative group rounded-lg overflow-hidden aspect-square bg-slate-100">
              {f.type === 'photo' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.dataUrl} alt={f.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1">
                  <Film className="w-6 h-6 text-slate-400" />
                  <span className="text-xs text-slate-400 truncate px-1 w-full text-center">{f.name}</span>
                </div>
              )}
              <button
                type="button"
                onClick={e => { e.stopPropagation(); onRemove(f.id); }}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RoomCard({ room, onUpdate, onDelete }: {
  room: Room;
  onUpdate: (r: Room) => void;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(true);

  function updateField(field: keyof Room, value: unknown) {
    onUpdate({ ...room, [field]: value });
  }

  function addInventoryItem() {
    const item: InventoryItem = { id: uuid(), name: '', quantity: 1, condition: 4, notes: '' };
    onUpdate({ ...room, inventory: [...room.inventory, item] });
  }

  function updateInventory(id: string, field: keyof InventoryItem, value: unknown) {
    onUpdate({
      ...room,
      inventory: room.inventory.map(i => i.id === id ? { ...i, [field]: value } : i),
    });
  }

  function removeInventory(id: string) {
    onUpdate({ ...room, inventory: room.inventory.filter(i => i.id !== id) });
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
      <div className="flex items-center gap-3 p-4 cursor-pointer" onClick={() => setExpanded(e => !e)}>
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
          <Home className="w-4 h-4 text-slate-500" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-900 truncate">{room.name || 'Unnamed Room'}</div>
          <div className={`text-xs font-medium px-1.5 py-0.5 rounded-full inline-block mt-0.5 ${CONDITION_COLOR[room.condition]}`}>
            {CONDITION_LABEL[room.condition]}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onDelete(); }}
            className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-0 border-t border-slate-50 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Room Name</label>
              <input
                value={room.name}
                onChange={e => updateField('name', e.target.value)}
                placeholder="e.g. Master Bedroom"
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Condition</label>
              <ConditionStars value={room.condition} onChange={v => updateField('condition', v)} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Notes</label>
              <textarea
                value={room.notes}
                onChange={e => updateField('notes', e.target.value)}
                rows={2}
                placeholder="Observations, issues, or anything notable..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>

          {/* Inventory */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-slate-600 flex items-center gap-1">
                <Package className="w-3.5 h-3.5" /> Inventory Items
              </label>
              <button
                type="button"
                onClick={addInventoryItem}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Add Item
              </button>
            </div>
            {room.inventory.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No inventory items yet.</p>
            ) : (
              <div className="space-y-2">
                {room.inventory.map(item => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-slate-50 rounded-xl p-2">
                    <input
                      value={item.name}
                      onChange={e => updateInventory(item.id, 'name', e.target.value)}
                      placeholder="Item name"
                      className="col-span-4 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={e => updateInventory(item.id, 'quantity', Number(e.target.value))}
                      className="col-span-2 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <select
                      value={item.condition}
                      onChange={e => updateInventory(item.id, 'condition', Number(e.target.value))}
                      className="col-span-3 bg-white border border-slate-200 rounded-lg px-1 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      {CONDITION_OPTIONS.map(n => <option key={n} value={n}>{n} – {CONDITION_LABEL[n]}</option>)}
                    </select>
                    <input
                      value={item.notes}
                      onChange={e => updateInventory(item.id, 'notes', e.target.value)}
                      placeholder="Notes"
                      className="col-span-2 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeInventory(item.id)}
                      className="col-span-1 text-slate-300 hover:text-red-500 transition-colors flex justify-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Room Photos */}
          <MediaUploader
            label="Room Photos & Videos"
            files={room.photos}
            onAdd={files => updateField('photos', [...room.photos, ...files])}
            onRemove={id => updateField('photos', room.photos.filter(p => p.id !== id))}
          />
        </div>
      )}
    </div>
  );
}

function DamageCard({ damage, onUpdate, onDelete }: {
  damage: Damage;
  onUpdate: (d: Damage) => void;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(true);

  function updateField(field: keyof Damage, value: unknown) {
    onUpdate({ ...damage, [field]: value });
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
      <div className="flex items-center gap-3 p-4 cursor-pointer" onClick={() => setExpanded(e => !e)}>
        <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-900 truncate">{damage.title || 'Untitled Damage'}</div>
          <div className={`text-xs font-medium px-1.5 py-0.5 rounded-full inline-block mt-0.5 ${SEVERITY_COLOR[damage.severity]}`}>
            {damage.severity}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onDelete(); }}
            className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-0 border-t border-slate-50 space-y-4 pt-4">
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Damage Title</label>
              <input
                value={damage.title}
                onChange={e => updateField('title', e.target.value)}
                placeholder="e.g. Cracked bathroom tile"
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Severity</label>
              <select
                value={damage.severity}
                onChange={e => updateField('severity', e.target.value as DamageSeverity)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Minor">Minor</option>
                <option value="Moderate">Moderate</option>
                <option value="Severe">Severe</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Location</label>
              <input
                value={damage.location}
                onChange={e => updateField('location', e.target.value)}
                placeholder="e.g. Master bathroom"
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Estimated Cost ($)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={damage.estimatedCost || ''}
                onChange={e => updateField('estimatedCost', Number(e.target.value))}
                placeholder="0.00"
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Description</label>
              <textarea
                value={damage.description}
                onChange={e => updateField('description', e.target.value)}
                rows={2}
                placeholder="Describe the damage in detail..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>
          <MediaUploader
            label="Damage Photos & Videos"
            files={damage.photos}
            onAdd={files => updateField('photos', [...damage.photos, ...files])}
            onRemove={id => updateField('photos', damage.photos.filter(p => p.id !== id))}
          />
        </div>
      )}
    </div>
  );
}

type Tab = 'overview' | 'rooms' | 'damages' | 'photos';

export default function InspectionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [inspection, setInspection] = useState<Inspection | null>(null);
  const [tab, setTab] = useState<Tab>('overview');
  const [saved, setSaved] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const data = getInspection(params.id as string);
    if (!data) { router.push('/dashboard'); return; }
    setInspection(data);
  }, [params.id, router]);

  function update(next: Inspection) {
    setInspection(next);
    setSaved(false);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveInspection({ ...next, updatedAt: new Date().toISOString() });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 600);
  }

  function addRoom() {
    if (!inspection) return;
    const room: Room = { id: uuid(), name: '', condition: 4, notes: '', inventory: [], photos: [] };
    update({ ...inspection, rooms: [...inspection.rooms, room] });
  }

  function updateRoom(id: string, room: Room) {
    if (!inspection) return;
    update({ ...inspection, rooms: inspection.rooms.map(r => r.id === id ? room : r) });
  }

  function deleteRoom(id: string) {
    if (!inspection) return;
    update({ ...inspection, rooms: inspection.rooms.filter(r => r.id !== id) });
  }

  function addDamage() {
    if (!inspection) return;
    const damage: Damage = {
      id: uuid(), title: '', description: '', severity: 'Minor',
      location: '', estimatedCost: 0, photos: [], reportedAt: new Date().toISOString(),
    };
    update({ ...inspection, damages: [...inspection.damages, damage] });
  }

  function updateDamage(id: string, damage: Damage) {
    if (!inspection) return;
    update({ ...inspection, damages: inspection.damages.map(d => d.id === id ? damage : d) });
  }

  function deleteDamage(id: string) {
    if (!inspection) return;
    update({ ...inspection, damages: inspection.damages.filter(d => d.id !== id) });
  }

  const allPhotos = inspection ? [
    ...inspection.photos,
    ...inspection.rooms.flatMap(r => r.photos),
    ...inspection.damages.flatMap(d => d.photos),
  ] : [];

  if (!inspection) return null;

  const totalCost = inspection.damages.reduce((sum, d) => sum + (d.estimatedCost || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          <Link href="/dashboard" className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 truncate">{inspection.propertyName}</span>
          </div>
          {saved && (
            <span className="text-xs text-green-600 font-medium flex items-center gap-1 flex-shrink-0">
              <Check className="w-3.5 h-3.5" /> Saved
            </span>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6 w-full sm:w-auto sm:inline-flex">
          {(['overview', 'rooms', 'damages', 'photos'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t === 'damages' && inspection.damages.length > 0 ? `Damages (${inspection.damages.length})` : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <div className="space-y-5 fade-in">
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h2 className="font-bold text-slate-900 text-lg mb-5">Inspection Summary</h2>
              <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                {[
                  { label: 'Platform', value: inspection.platform },
                  { label: 'Type', value: inspection.inspectionType },
                  { label: 'Property', value: inspection.propertyName },
                  { label: 'Address', value: inspection.propertyAddress || '—' },
                  { label: 'Inspector', value: inspection.inspectorName || '—' },
                  { label: 'Guest', value: inspection.guestName || '—' },
                  { label: 'Inspection Date', value: inspection.inspectionDate },
                  { label: 'Check-In', value: inspection.checkInDate || '—' },
                  { label: 'Check-Out', value: inspection.checkOutDate || '—' },
                ].map(row => (
                  <div key={row.label} className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">{row.label}</span>
                    <span className="text-slate-800 font-medium">{row.value}</span>
                  </div>
                ))}
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Overall Condition</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full inline-block w-fit ${CONDITION_COLOR[inspection.overallCondition]}`}>
                    {inspection.overallCondition} – {CONDITION_LABEL[inspection.overallCondition]}
                  </span>
                </div>
              </div>
              {inspection.notes && (
                <div className="mt-5 pt-5 border-t border-slate-50">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">Notes</p>
                  <p className="text-slate-700 text-sm">{inspection.notes}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Rooms', value: inspection.rooms.length, onClick: () => setTab('rooms'), color: 'text-blue-600' },
                { label: 'Damages', value: inspection.damages.length, onClick: () => setTab('damages'), color: 'text-amber-600' },
                { label: 'Media Files', value: allPhotos.length, onClick: () => setTab('photos'), color: 'text-emerald-600' },
              ].map(stat => (
                <button
                  key={stat.label}
                  onClick={stat.onClick}
                  className="bg-white rounded-2xl border border-slate-100 p-4 text-center hover:border-blue-200 transition-colors"
                >
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </button>
              ))}
            </div>

            {totalCost > 0 && (
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-center gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0" />
                <div>
                  <div className="font-bold text-amber-900">Total Estimated Damage Cost</div>
                  <div className="text-2xl font-extrabold text-amber-700">${totalCost.toFixed(2)}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Rooms Tab */}
        {tab === 'rooms' && (
          <div className="space-y-4 fade-in">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 text-lg">Rooms & Inventory</h2>
              <button
                onClick={addRoom}
                className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Room
              </button>
            </div>
            {inspection.rooms.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
                <Home className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                <p className="text-slate-500 text-sm mb-4">No rooms documented yet.</p>
                <button onClick={addRoom} className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Add your first room
                </button>
              </div>
            ) : (
              inspection.rooms.map(room => (
                <RoomCard
                  key={room.id}
                  room={room}
                  onUpdate={r => updateRoom(room.id, r)}
                  onDelete={() => deleteRoom(room.id)}
                />
              ))
            )}
          </div>
        )}

        {/* Damages Tab */}
        {tab === 'damages' && (
          <div className="space-y-4 fade-in">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 text-lg">Damage Reports</h2>
              <button
                onClick={addDamage}
                className="inline-flex items-center gap-1.5 bg-amber-500 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-amber-600 transition-colors"
              >
                <Plus className="w-4 h-4" /> Log Damage
              </button>
            </div>
            {inspection.damages.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
                <AlertTriangle className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                <p className="text-slate-500 text-sm mb-4">No damages recorded.</p>
                <button onClick={addDamage} className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                  Log first damage
                </button>
              </div>
            ) : (
              <>
                {totalCost > 0 && (
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm">
                    <span className="font-semibold text-amber-800">Total estimated: </span>
                    <span className="text-amber-700 font-bold">${totalCost.toFixed(2)}</span>
                  </div>
                )}
                {inspection.damages.map(damage => (
                  <DamageCard
                    key={damage.id}
                    damage={damage}
                    onUpdate={d => updateDamage(damage.id, d)}
                    onDelete={() => deleteDamage(damage.id)}
                  />
                ))}
              </>
            )}
          </div>
        )}

        {/* Photos Tab */}
        {tab === 'photos' && (
          <div className="space-y-5 fade-in">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 text-lg">All Media ({allPhotos.length})</h2>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 p-5">
              <p className="text-xs text-slate-400 mb-4">Add inspection-level photos and videos. Room and damage photos can be added in their respective tabs.</p>
              <MediaUploader
                label="General Inspection Photos & Videos"
                files={inspection.photos}
                onAdd={files => update({ ...inspection, photos: [...inspection.photos, ...files] })}
                onRemove={id => update({ ...inspection, photos: inspection.photos.filter(p => p.id !== id) })}
              />
            </div>
            {allPhotos.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-600 mb-3">All Photos & Videos</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {allPhotos.map(f => (
                    <div key={f.id} className="rounded-xl overflow-hidden aspect-square bg-slate-100 relative">
                      {f.type === 'photo' ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={f.dataUrl} alt={f.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-1">
                          <Film className="w-6 h-6 text-slate-400" />
                          <span className="text-xs text-slate-400 truncate px-1 w-full text-center">{f.name}</span>
                        </div>
                      )}
                      {f.type === 'photo' && (
                        <div className="absolute bottom-1 left-1">
                          <Camera className="w-3.5 h-3.5 text-white drop-shadow" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
