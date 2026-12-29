import { ListingForm } from '@/components/forms';
import FormLayout from '@/components/split-layout';
import { PageHero } from '@/components/sections';
export const metadata = { title: 'Submit a listing' };
export default function Submit() {
  return (
    <>
      <PageHero crumbs={[['Submit a listing']]} eyebrow="For builders" title="Put your work *on the map*" text="Draft your profile now. Online submissions are not open yet." variant="prism" />
      <FormLayout heading="Make your listing earn attention" points={[['Lead with the job', 'Say what it does before how it works.'], ['Be specific', 'Name the users, integrations and pricing model.'], ['Skip the hype', 'Claims you can show beat adjectives.']]}>
        <ListingForm />
      </FormLayout>
    </>
  );
}
