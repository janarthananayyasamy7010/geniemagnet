'use client';
import SingletonEditor from '@/components/admin/SingletonEditor';
import { settingsFields } from '@/lib/schemas';
import { defaultSettings } from '@/content/defaults';
export default function Settings() {
  return <SingletonEditor name="settings" title="Brand, contact & payments" sub="Colours, contact details, social links, the paid consultation fee and payment links, and tracking codes. Changes apply across the whole website." fields={settingsFields} defaults={defaultSettings} viewHref="/" />;
}
