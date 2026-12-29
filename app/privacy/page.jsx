import Legal from '@/components/legal';
export const metadata = { title: 'Privacy' };
export default function Privacy() {
  return <Legal crumb="Privacy" title="Privacy *information*" sections={[
    ['What this site stores', 'Your saved and compared listings are kept in your browser’s local storage. You can clear them at any time from the Saved and Compare pages or your browser settings.'],
    ['Forms', 'The request, contact and listing forms build a text brief on your device. They do not transmit what you type.'],
    ['Accounts', 'There are no user accounts at present.'],
    ['External links', 'Provider websites have their own privacy practices.'],
  ]} />;
}
