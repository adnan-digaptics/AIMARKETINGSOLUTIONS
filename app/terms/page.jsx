import Legal from '@/components/legal';
export const metadata = { title: 'Terms of use' };
export default function Terms() {
  return <Legal crumb="Terms" title="Terms of *use*" sections={[
    ['Using the marketplace', 'Use the directory responsibly and only share content you have permission to share.'],
    ['Listing information', 'Descriptions and pricing labels are indicative. Sample listings are illustrative and are not real offers. Verify details with the provider.'],
    ['Trademarks', 'Product names and marks belong to their respective owners. A listing does not imply endorsement or partnership.'],
  ]} />;
}
