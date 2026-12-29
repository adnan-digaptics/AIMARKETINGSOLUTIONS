'use client';
import { CompareButton, SaveButton } from './card';
export default function DetailActions({ item }) {
  return <div className="flex gap-3"><SaveButton item={item} /><CompareButton item={item} label /></div>;
}
