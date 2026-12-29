import SubjectForm from '@/components/subject-form';
import FormLayout from '@/components/split-layout';
import { PageHero } from '@/components/sections';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (
    <>
      <PageHero crumbs={[['Contact']]} eyebrow="Say hello" title="Let’s *talk*" text="Questions, corrections or partnership ideas." color="#27bfd6" variant="orbit" />
      <FormLayout heading="What people write about" points={[['Listings', 'Corrections or updates to a profile.'], ['Partnerships', 'Featured placements and stack collaborations.'], ['Guidance', 'Help narrowing down your options.']]}>
        <SubjectForm contact />
      </FormLayout>
    </>
  );
}
