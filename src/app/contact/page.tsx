import { redirect } from 'next/navigation';

export default function DeprecatedContactPage() {
  redirect('/contact-about');
}
