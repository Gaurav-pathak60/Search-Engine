import WebSearchResults from '@/components/WebSearchResults';
import Link from 'next/link';

export default async function WebSearchPage({ searchParams }) {
  const params = await searchParams;
  const startIndex = params?.start || '0'; // SerpAPI starts from 0
  const searchTerm = params?.searchTerm || '';

  if (!searchTerm) {
    return <div className="p-10 text-center">No search term provided</div>;
  }

  const response = await fetch(
    `https://serpapi.com/search.json?q=${searchTerm}&api_key=${process.env.SERP_API_KEY}&engine=google&start=${startIndex}`,
    { cache: 'no-store' }
  );

  const data = await response.json();

  if (!response.ok) {
    console.log('API Error:', data);
    return (
      <div className="p-10 text-center text-red-500">
        Error fetching results. Please try again.
      </div>
    );
  }

  const results = data.organic_results || [];

  if (results.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center pt-10">
        <h1 className="text-3xl mb-4">
          No results found for {searchTerm}
        </h1>
        <p className="text-lg">
          Try searching the web for something else{' '}
          <Link href="/" className="text-blue-500">
            Home
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <WebSearchResults results={results} />
    </div>
  );
}