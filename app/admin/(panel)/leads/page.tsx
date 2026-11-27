'use client';
import { useEffect, useState } from 'react';
import { api, Doc, fmtDate } from '@/components/admin/api';
import { PageHead, toast } from '@/components/admin/Shell';

const stages = ['New', 'Qualified', 'Contacted', 'Paid session', 'Proposal sent', 'Won', 'Not a fit'];

export default function Leads() {
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [stage, setStage] = useState('');
  const load = () => api.list('leads').then((d) => setDocs(d.sort((a, b) => b.created_at.localeCompare(a.created_at)))).catch((e) => toast(e.message, 'error'));
  useEffect(() => { load(); }, []);
  async function update(d: Doc, patch: any) {
    const saved = await api.save({ ...d, data: { ...d.data, ...patch } });
    setDocs((all) => all!.map((x) => (x.id === d.id ? saved : x)));
  }
  function exportCsv() {
    const cols = ['created_at', 'name', 'email', 'phone', 'company', 'country', 'revenue', 'source', 'stage', 'message', 'notes'];
    const rows = (docs || []).map((d) => cols.map((c) => `"${String(c === 'created_at' ? d.created_at : d.data[c] ?? '').replace(/"/g, '""')}"`).join(','));
    const blob = new Blob([[cols.join(','), ...rows].join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `geniemagnet-leads-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  }
  const shown = (docs || []).filter((d) => !stage || (d.data.stage || 'New') === stage);
  return (
    <>
      <PageHead title="Leads" sub="Every enquiry and consultation application from the website.">
        <button onClick={exportCsv} className="btn btn-line !min-h-[42px] text-sm">Export CSV</button>
      </PageHead>
      <div className="px-5 lg:px-10 pb-16">
        <div className="flex gap-2 flex-wrap mb-5 text-[13px]">
          {['', ...stages].map((s) => <button key={s} onClick={() => setStage(s)} className={`px-3 py-1.5 rounded-full border ${stage === s ? 'bg-ink text-white border-ink' : 'bg-white border-line'}`}>{s || 'All'} {s ? `(${(docs || []).filter((d) => (d.data.stage || 'New') === s).length})` : ''}</button>)}
        </div>
        {!docs ? <p className="text-muted">Loading…</p> : shown.length === 0 ? <p className="bg-white rounded-2xl border border-dashed border-line p-10 text-center text-muted">No leads here yet. Enquiries from the contact and consultation forms appear automatically.</p> : (
          <ul className="grid gap-3">
            {shown.map((d) => (
              <li key={d.id} className="bg-white rounded-2xl border border-line">
                <button onClick={() => setOpen(open === d.id ? null : d.id)} className="w-full text-left flex flex-wrap items-center gap-x-4 gap-y-1 p-4 lg:p-5">
                  <span className="font-semibold">{d.data.name}</span>
                  <span className="text-[13px] text-muted">{d.data.company}</span>
                  <span className="text-[12px] rounded-full bg-slate-100 px-2 py-0.5">{d.data.source === 'branding' ? 'Personal branding' : d.data.source}</span>
                  {typeof d.data.fitScore === 'number' && <span className={`text-[12px] font-bold rounded-full px-2 py-0.5 ${d.data.fitScore >= 7 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>Fit {d.data.fitScore}/9</span>}
                  <span className="text-[13px] text-muted ml-auto">{fmtDate(d.created_at)}</span>
                  <span className="text-[12px] font-semibold rounded-full bg-blue/10 text-blue px-2.5 py-1">{d.data.stage || 'New'}</span>
                </button>
                {open === d.id && (
                  <div className="border-t border-line p-4 lg:p-5 grid gap-4 text-[14px]">
                    <div className="grid sm:grid-cols-2 gap-2">
                      <p><a className="text-blue" href={`mailto:${d.data.email}`}>{d.data.email}</a></p>
                      {d.data.phone && <p><a className="text-blue" href={`https://wa.me/${d.data.phone.replace(/\D/g, '')}`} target="_blank">{d.data.phone} (WhatsApp)</a></p>}
                      {d.data.country && <p>Country: {d.data.country}</p>}
                      {d.data.revenue && <p>Revenue: {d.data.revenue}</p>}
                    </div>
                    {d.data.answers && (
                      <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 rounded-xl bg-slate-50 p-3 text-[13px]">
                        {Object.entries(d.data.answers as Record<string, string>).map(([k, v]) => <div key={k}><dt className="text-muted capitalize">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
                      </dl>
                    )}
                    {d.data.website && <p><a className="text-blue break-all" href={d.data.website} target="_blank">{d.data.website}</a></p>}
                    {d.data.message && <p className="whitespace-pre-line rounded-xl bg-slate-50 p-3">{d.data.message}</p>}
                    <div className="flex flex-wrap gap-3 items-center">
                      <label className="text-[13px] font-semibold">Stage <select value={d.data.stage || 'New'} onChange={(e) => update(d, { stage: e.target.value })} className="input !min-h-[38px] !w-auto ml-2">{stages.map((s) => <option key={s}>{s}</option>)}</select></label>
                    </div>
                    <textarea defaultValue={d.data.notes} onBlur={(e) => e.target.value !== d.data.notes && update(d, { notes: e.target.value }).then(() => toast('Notes saved'))} rows={2} placeholder="Private notes" className="input" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
