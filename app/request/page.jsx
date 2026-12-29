import SubjectForm from '@/components/subject-form';
import FormLayout from '@/components/split-layout';
import { PageHero } from '@/components/sections';
export const metadata = { title: 'Request a solution' };
export default function Request() {
  return (
    <>
      <PageHero crumbs={[['Request a solution']]} eyebrow="Briefing desk" title="Tell us what you *need*" text="A clear brief gets better answers from any provider." color="#8d1016" variant="nodes" />
      <FormLayout heading="How to write a good brief" points={[['Name the task', 'What happens today, and who does it?'], ['Define done', 'What would make this worth paying for?'], ['List the limits', 'Systems, data rules, budget and timing.']]}>
        <SubjectForm />
      </FormLayout>
    </>
  );
}
