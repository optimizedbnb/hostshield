'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Shield, Plus, ClipboardList, AlertTriangle, Home, ArrowRight, Trash2, Calendar, User } from 'lucide-react';
import { Inspection } from '@/lib/types';
import { getInspections, deleteInspection } from '@/lib/storage';

const CONDITION_LABEL: Record<number, string> = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' };
const CONDITION_COLOR: Record<number, string> = {
  1: 'bg-red-100 text-red-700',
  2: 'bg-orange-100 text-orange-700',
  3: 'bg-yellow-100 text-yellow-700',
  4: 'bg-blue-100 text-blue-700',
  5: 'bg-green-100 text-green-700',
};
const PLATFORM_COLOR: Record<string, string> = {
  'Airbnb': 'bg-rose-100 text-rose-700',
  'VRBO': 'bg-blue-100 text-blue-700',
  'Booking.com': 'bg-indigo-100 text-indigo-700',
  'Other': 'bg-slate-100 text-slate-700',
};

export default function DashboardPage() {
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setInspections(getInspections());
    setLoaded(true);
  }, []);

  function handleDelete(id: string) {
    if (!confirm('Delete this inspection? This cannot be undone.')) return;
    deleteInspection(id);
    setInspections(prev => prev.filter(i => i.id !== id));
  }

  const totalDamages = inspections.reduce((sum, i) => sum + i.damages.length, 0);
  const totalRooms = inspections.reduce((sum, i) => sum + i.rooms.length, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900">HostShield</span>
          </Link>
          <Link
            href="/dashboard/new"
            className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" /> New Inspection
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Inspections', value: inspections.length, icon: ClipboardList, color: 'text-blue-600 bg-blue-50' },
            { label: 'Rooms Documented', value: totalRooms, icon: Home, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Damages Logged', value: totalDamages, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Inspection List */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-slate-900">Your Inspections</h1>
        </div>

        {!loaded ? null : inspections.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-16 text-center">
            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-slate-700 mb-2">No inspections yet</h2>
            <p className="text-slate-400 text-sm mb-6">Create your first inspection to start documenting your property.</p>
            <Link
              href="/dashboard/new"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" /> Create First Inspection
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {inspections.map(inspection => (
              <div key={inspection.id} className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-4 card-hover">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PLATFORM_COLOR[inspection.platform] ?? 'bg-slate-100 text-slate-700'}`}>
                      {inspection.platform}
                    </span>
                    <span className="text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                      {inspection.inspectionType}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CONDITION_COLOR[inspection.overallCondition]}`}>
                      {CONDITION_LABEL[inspection.overallCondition]}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 truncate">{inspection.propertyName}</h3>
                  <div className="flex flex-wrap gap-3 mt-1 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{inspection.inspectionDate}</span>
                    {inspection.guestName && <span className="flex items-center gap-1"><User className="w-3 h-3" />{inspection.guestName}</span>}
                    <span>{inspection.rooms.length} rooms</span>
                    {inspection.damages.length > 0 && (
                      <span className="text-amber-600 font-medium">{inspection.damages.length} damage{inspection.damages.length !== 1 ? 's' : ''}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={`/dashboard/${inspection.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    View <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(inspection.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete inspection"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
