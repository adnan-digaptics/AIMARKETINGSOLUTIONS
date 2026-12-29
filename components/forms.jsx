'use client';
import { useState } from 'react';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import { categories, industries, kindLabels, kinds } from '@/lib/data';

// There is no backend: forms build a brief the visitor can copy or download. Nothing is sent.
const notes = 'Nothing is sent from this page. You will get a tidy brief to copy or download.';

function Field({ label, name, as = 'input', children, ...rest }) {
  const Tag = as;
  return <label className="label">{label}<Tag name={name} className="field" {...rest}>{children}</Tag></label>;
}

function Brief({ title, filename, children }) {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const lines = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    setText(`${title}\n\n${lines.join('\n')}`); setCopied('');
  };
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied('Copied'); } catch { setCopied('Select the text and copy it'); } };
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: filename });
    a.click(); URL.revokeObjectURL(url);
  };
  return (
    <>
      <form onSubmit={submit} className={`card space-y-5 p-6 sm:p-9 ${text ? 'hidden' : ''}`}>
        {children}
        <button type="submit" className="btn btn-ink w-full">Prepare my brief <ArrowRight size={17} /></button>
        <p className="text-center text-xs font-semibold text-muted">{notes}</p>
      </form>
      {text && (
        <div className="card pop-in p-6 sm:p-9" role="status">
          <span className="grid size-14 place-items-center  bg-race"><Check /></span>
          <h2 className="h3 mt-5">Your brief is ready</h2>
          <p className="lede mt-2">It has not been sent anywhere. Copy or download it to share.</p>
          <pre className="mt-6 max-h-72 overflow-auto whitespace-pre-wrap  bg-paper p-5 font-sans text-sm leading-relaxed" data-lenis-prevent>{text}</pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={copy} className="btn btn-ink"><Copy size={16} /> {copied || 'Copy'}</button>
            <button type="button" onClick={download} className="btn btn-line"><Download size={16} /> Download</button>
            <button type="button" onClick={() => setText('')} className="btn btn-line">Edit</button>
          </div>
        </div>
      )}
    </>
  );
}

export function RequestForm({ subject = '', contact = false }) {
  return (
    <Brief title={contact ? 'Message for AI Solutions Market' : 'AI solution request'} filename={contact ? 'message.txt' : 'solution-brief.txt'}>
      <div className="grid gap-5 sm:grid-cols-2"><Field label="Your name" name="Name" required maxLength={80} autoComplete="name" /><Field label="Email" name="Email" type="email" required autoComplete="email" /></div>
      <Field label="Subject" name="Subject" required maxLength={150} defaultValue={subject} />
      {!contact && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Industry" name="Industry" as="select">{industries.map((i) => <option key={i.slug}>{i.name}</option>)}</Field>
          <Field label="Timeline" name="Timeline" as="select">{['Exploring', 'This month', 'This quarter', 'Later'].map((t) => <option key={t}>{t}</option>)}</Field>
        </div>
      )}
      <Field label={contact ? 'Message' : 'What should the solution do?'} name="Details" as="textarea" required minLength={10} maxLength={3000} rows={6} />
    </Brief>
  );
}

export function ListingForm() {
  return (
    <Brief title="Listing draft" filename="listing-draft.txt">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Listing name" name="Name" required maxLength={100} />
        <Field label="Type" name="Type" as="select">{kinds.map((k) => <option key={k}>{kindLabels[k]}</option>)}</Field>
        <Field label="Category" name="Category" as="select">{categories.map((c) => <option key={c.slug}>{c.name}</option>)}</Field>
        <Field label="Industry" name="Industry" as="select">{industries.map((c) => <option key={c.slug}>{c.name}</option>)}</Field>
        <Field label="Website" name="Website" type="url" placeholder="https://" />
        <Field label="Pricing" name="Pricing" as="select">{['Free', 'Freemium', 'Paid', 'Custom'].map((p) => <option key={p}>{p}</option>)}</Field>
      </div>
      <Field label="Tags" name="Tags" maxLength={200} placeholder="CRM, workflow, integrations" />
      <Field label="Description" name="Description" as="textarea" required minLength={20} maxLength={3000} rows={6} />
    </Brief>
  );
}
