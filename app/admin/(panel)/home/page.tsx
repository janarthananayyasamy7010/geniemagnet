'use client';
import SingletonEditor from '@/components/admin/SingletonEditor';
import { homeFields } from '@/lib/schemas';
import { defaultHome } from '@/content/defaults';
export default function HomeEdit() {
  return <SingletonEditor name="home" title="Homepage" sub="Every headline, paragraph and button on the homepage. Reorder or hide sections under Layout." fields={homeFields} defaults={defaultHome} viewHref="/" />;
}
