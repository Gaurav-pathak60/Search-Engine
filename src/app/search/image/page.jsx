import ImageSearchResults from '@/components/ImageSearchResults';
import Link from 'next/link';

export default async function ImageSearchPage({ searchParams }) {
  const params = await searchParams;
  const startIndex = params?.start || '0';
  const searchTerm = params?.searchTerm || '';

  if (!searchTerm) {
    return <div className="p-10 text-center">No search term provided</div>;
  }

  const response = await fetch(
    `https://serpapi.com/search.json?q=${searchTerm}&api_key=${process.env.SERP_API_KEY}&engine=google_images&start=${startIndex}`,
    { cache: 'no-store' }
  );

  const data = await response.json();

  if (!response.ok) {
    console.log('API Error:', data);
    return (
      <div className="p-10 text-center text-red-500">
        Error fetching images. Please try again.
      </div>
    );
  }

  const results = data.images_results || [];

  if (results.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center pt-10">
        <h1 className="text-3xl mb-4">
          No images found for {searchTerm}
        </h1>
        <p className="text-lg">
          Try searching something else{' '}
          <Link href="/" className="text-blue-500">
            Home
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <ImageSearchResults results={results} />
    </div>
  );
}