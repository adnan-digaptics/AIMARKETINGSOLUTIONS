'use client';
// Without a server, the filters in the address bar are applied in the browser.
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { readQuery } from '@/lib/query';
import DirectoryView from './directory-view';

function FromAddress(props) {
  return <DirectoryView {...props} query={readQuery(Object.fromEntries(useSearchParams()))} />;
}

export default function StaticDirectory(props) {
  return <Suspense fallback={<DirectoryView {...props} />}><FromAddress {...props} /></Suspense>;
}
