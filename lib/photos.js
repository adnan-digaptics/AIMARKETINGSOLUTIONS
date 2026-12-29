// Free photos from Unsplash (Unsplash License), loaded from their image CDN.
// Only photos without recognisable people: the license does not cover a person's consent.
// To use your own, replace the ids here or give a full https URL.
export const photoUrl = (id, width = 1200) => (/^https?:/.test(id) ? id : `https://images.unsplash.com/${id}?w=${width}&q=75&auto=format&fit=crop`);

export const scenes = {
  hero: 'photo-1719650592946-55163c4994cb', // neural network
  inner: 'photo-1677442135703-1787eea5ce01', // circuit brain
  showcase: 'photo-1697577418970-95d99b5a55cf', // AI chip
  finale: 'photo-1771226285018-a90565c798f8', // data streams
};

export const categoryPhotos = {
  writing: ['photo-1488190211105-8b0e65b80b4e', 'photo-1499750310107-5fef28a66643', 'photo-1501504905252-473c47e087f8'],
  images: ['photo-1618005198919-d3d4b5a92ead', 'photo-1622737133809-d95047b9e673', 'photo-1625014618427-fbc980b974f5'],
  video: ['photo-1757845524683-611470b2d7ce', 'photo-1727451139462-cd34008cd50b', 'photo-1574446615002-35ec8a8f0da2'],
  chatbots: ['photo-1553775282-20af80779df7', 'photo-1622547748225-3fc4abd2cca0'],
  automation: ['photo-1647427060118-4911c9821b82', 'photo-1655393001768-d946c97d6fd1', 'photo-1716191299980-a6e8827ba10b'],
  coding: ['photo-1461749280684-dccba630e2f6', 'photo-1515879218367-8466d910aaa4', 'photo-1542831371-29b0f74f9713', 'photo-1607799279861-4dd421887fb3'],
  research: ['photo-1524995997946-a1c2e315a42f', 'photo-1457369804613-52c61a468e7d', 'photo-1588580000645-4562a6d2c839'],
  voice: ['photo-1589903308904-1010c2294adc', 'photo-1627667050609-d4ba6483a368', 'photo-1640957454144-392c8b05d5a5'],
  analytics: ['photo-1551288049-bebda4e38f71', 'photo-1460925895917-afdab827c52f', 'photo-1666875753105-c63a6f3bdc86'],
  consulting: ['photo-1460925895917-afdab827c52f', 'photo-1558494949-ef010cbdcc31', 'photo-1499750310107-5fef28a66643', 'photo-1501504905252-473c47e087f8'],
};
const spare = ['photo-1558494949-ef010cbdcc31', 'photo-1695668548342-c0c1ad479aee', 'photo-1683322499436-f4383dd59f5a'];

const hash = (s) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
// The same key always gets the same photo.
export const photoFor = (key, category) => { const list = categoryPhotos[category] || spare; return list[hash(key) % list.length]; };
