'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { RequestForm } from './forms';

function FromAddress({ contact }) {
  const s = (useSearchParams().get('subject') || '').slice(0, 150);
  return <RequestForm key={s} subject={s} contact={contact} />;
}

// The request form, pre-filled from ?subject=
export default function SubjectForm({ contact }) {
  return <Suspense fallback={<RequestForm subject="" contact={contact} />}><FromAddress contact={contact} /></Suspense>;
}
