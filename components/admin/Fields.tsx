'use client';
import { useRef, useState } from 'react';
import { marked } from 'marked';
import type { Field } from '@/lib/schemas';
import { api } from './api';
import { toast } from './Shell';

export const inputCls = 'w-full min-h-[44px] rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] focus:outline-none focus:border-blue focus:ring-[3px] focus:ring-blue/15';

export function MarkdownEditor({ value, onChange, rows = 18, id }: { value: string; onChange: (v: string) => void; rows?: number; id?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const wrap = (before: string, after = '', placeholder = 'text') => {
    const el = ref.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = value.slice(s, e) || placeholder;
    const next = value.slice(0, s) + before + sel + after + value.slice(e);
    onChange(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + sel.length); });
  };
  const line = (prefix: string) => {
    const el = ref.current; if (!el) return;
    const s = value.lastIndexOf('\n', el.selectionStart - 1) + 1;
    onChange(value.slice(0, s) + prefix + value.slice(s));
  };
  async function img(f?: File) {
    if (!f) return;
    try { const url = await api.upload(f); wrap(`![`, `](${url})`, 'describe the image'); toast('Image uploaded'); } catch (e: any) { toast(e.message, 'error'); }
  }
  const tools: [string, () => void][] = [
    ['H2', () => line('## ')], ['H3', () => line('### ')], ['Bold', () => wrap('**', '**')], ['Italic', () => wrap('*', '*')],
    ['Link', () => wrap('[', '](https://)', 'link text')], ['List', () => line('- ')], ['Quote', () => line('> ')],
  ];
  return (
    <div className="rounded-xl border border-line bg-white overflow-hidden">
      <div className="flex flex-wrap items-center gap-1 border-b border-line px-2 py-1.5 bg-slate-50">
        <button type="button" onClick={() => setTab('write')} className={`px-3 py-1 rounded-md text-[13px] ${tab === 'write' ? 'bg-white shadow-sm font-semibold' : ''}`}>Write</button>
        <button type="button" onClick={() => setTab('preview')} className={`px-3 py-1 rounded-md text-[13px] ${tab === 'preview' ? 'bg-white shadow-sm font-semibold' : ''}`}>Preview</button>
        <span className="w-px h-5 bg-line mx-1" />
        {tab === 'write' && tools.map(([l, fn]) => <button type="button" key={l} onClick={fn} className="px-2 py-1 rounded-md text-[13px] hover:bg-white">{l}</button>)}
        {tab === 'write' && <label className="px-2 py-1 rounded-md text-[13px] hover:bg-white cursor-pointer">Image<input type="file" accept="image/*" className="hidden" onChange={(e) => img(e.target.files?.[0])} /></label>}
      </div>
      {tab === 'write' ? (
        <textarea id={id} ref={ref} value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className="w-full p-4 font-mono text-[14px] leading-relaxed focus:outline-none resize-y" />
      ) : (
        <div className="prose p-6 max-w-none" dangerouslySetInnerHTML={{ __html: marked.parse(value || '', { async: false }) as string }} />
      )}
    </div>
  );
}

export function ImageInput({ value, onChange, accept = 'image/*' }: { value: string; onChange: (v: string) => void; accept?: string }) {
  const [busy, setBusy] = useState(false);
  async function up(f?: File) {
    if (!f) return;
    setBusy(true);
    try { onChange(await api.upload(f)); toast('Uploaded'); } catch (e: any) { toast(e.message, 'error'); }
    setBusy(false);
  }
  const isVid = /\.(mp4|mov|webm|m4v)(\?|$)/i.test(value || '');
  return (
    <div className="flex gap-3 items-start">
      {value ? (isVid ? <video src={value} className="size-16 rounded-lg object-cover bg-slate-100" muted /> : <img src={value} alt="" className="size-16 rounded-lg object-cover bg-slate-100" />) : <div className="size-16 rounded-lg bg-slate-100 shrink-0" />}
      <div className="flex-1 grid gap-2">
        <input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="https://… or upload" className={inputCls} />
        <label className="text-[13px] font-semibold text-blue cursor-pointer w-fit">{busy ? 'Uploading…' : 'Upload file'}<input type="file" accept={accept} className="hidden" onChange={(e) => up(e.target.files?.[0])} /></label>
      </div>
    </div>
  );
}

export function FieldInput({ field, value, onChange }: { field: Field; value: any; onChange: (v: any) => void }) {
  const id = `f-${field.name}`;
  let control: React.ReactNode;
  switch (field.type) {
    case 'textarea':
      control = <textarea id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} rows={3} className={inputCls} placeholder={field.placeholder} />;
      break;
    case 'markdown':
      control = <MarkdownEditor id={id} value={value ?? ''} onChange={onChange} rows={12} />;
      break;
    case 'number':
      control = <input id={id} type="number" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} className={inputCls + ' max-w-40'} />;
      break;
    case 'select':
      control = (
        <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls + ' max-w-72'}>
          <option value="">Select</option>
          {field.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      );
      break;
    case 'boolean':
      control = <input id={id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[var(--blue)]" />;
      break;
    case 'color':
      control = (
        <div className="flex gap-3 items-center">
          <input id={id} type="color" value={value || '#000000'} onChange={(e) => onChange(e.target.value)} className="size-11 rounded-lg border border-line cursor-pointer" />
          <input value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls + ' max-w-36 font-mono'} />
        </div>
      );
      break;
    case 'image':
      control = <ImageInput value={value} onChange={onChange} />;
      break;
    case 'datetime':
      control = <input id={id} type="datetime-local" value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls + ' max-w-72'} />;
      break;
    case 'list':
      control = (
        <>
          <textarea id={id} value={(value || []).join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} onBlur={(e) => onChange(e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} rows={Math.max(3, (value || []).length + 1)} className={inputCls} />
          <p className="text-[12px] text-muted mt-1">One item per line.</p>
        </>
      );
      break;
    case 'repeater': {
      const items: any[] = value || [];
      control = (
        <div className="grid gap-3">
          {items.map((it, i) => (
            <div key={i} className="rounded-xl border border-line p-4 grid gap-3 bg-slate-50/60">
              {field.fields!.map((sf) => (
                <FieldInput key={sf.name} field={sf} value={it[sf.name]} onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [sf.name]: v } : x)))} />
              ))}
              <div className="flex gap-4 text-[13px]">
                {i > 0 && <button type="button" onClick={() => { const n = [...items]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; onChange(n); }}>Move up</button>}
                <button type="button" className="text-red" onClick={() => onChange(items.filter((_, j) => j !== i))}>Remove</button>
              </div>
            </div>
          ))}
          <button type="button" onClick={() => onChange([...items, {}])} className="text-[14px] font-semibold text-blue w-fit">Add item</button>
        </div>
      );
      break;
    }
    default:
      control = <input id={id} type={field.type === 'url' ? 'url' : 'text'} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputCls} placeholder={field.placeholder} />;
  }
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[14px] font-semibold">{field.label}</label>
      {control}
      {field.help && <p className="text-[12px] text-muted">{field.help}</p>}
    </div>
  );
}

export function FieldGroups({ fields, data, set }: { fields: Field[]; data: any; set: (k: string, v: any) => void }) {
  const groups = Array.from(new Set(fields.map((f) => f.group || 'Content')));
  return (
    <div className="grid gap-6">
      {groups.map((g) => (
        <section key={g} className="bg-white rounded-2xl border border-line p-5 lg:p-7">
          {groups.length > 1 && <h2 className="font-semibold mb-5">{g}</h2>}
          <div className="grid gap-5">
            {fields.filter((f) => (f.group || 'Content') === g).map((f) => (
              <FieldInput key={f.name} field={f} value={data?.[f.name]} onChange={(v) => set(f.name, v)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
