export interface SampleTestimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  blend: string;
}

/**
 * Sample / demo tasting notes for demonstration purposes only.
 * Not presented as verified customer ratings.
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    quote:
      'Cracking the tin fills the entire kitchen with fresh green cardamom before the kettle even warms. Simmered with whole milk, the balance tastes remarkably close to home-ground masala.',
    author: 'Ananya Deshmukh',
    context: 'Sample Tasting Note · Classic Masala Chai',
    blend: 'classic-masala-chai',
  },
  {
    id: 'sample-2',
    quote:
      'Most ginger teas turn sharp or artificial. Here, the Meghalaya ginger lands clean and warming beneath a rounded, velvety Assam body.',
    author: 'Rohan Malhotra',
    context: 'Sample Tasting Note · Ginger Chai',
    blend: 'ginger-chai',
  },
  {
    id: 'sample-3',
    quote:
      'Elegant restraint. Just Assam leaf and sweet Idukki cardamom—ideal for late afternoons when you want aroma without heavy spice.',
    author: 'Meera Nair',
    context: 'Sample Tasting Note · Elaichi Chai',
    blend: 'elaichi-chai',
  },
];
