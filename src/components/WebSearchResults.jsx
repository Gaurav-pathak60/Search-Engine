import Link from 'next/link';
import PaginationButtons from './PaginationButtons';

export default function WebSearchResults({ results }) {
  return (
    <div className='w-full mx-auto px-3 sm:pb-24 pb-40 sm:pl-[5%] md:pl-[14%] lg:pl-52'>

      {results.map((result) => (
        <div className='mb-8 max-w-xl' key={result.position}>
          <div className='group flex flex-col'>
            <Link href={result.link} className='text-sm text-gray-600'>
              {result.displayed_link || result.link}
            </Link>

            <Link
              href={result.link}
              className='group-hover:underline decoration-blue-800 text-xl truncate font-medium text-blue-800'
            >
              {result.title}
            </Link>
          </div>

          <p className='text-gray-600'>{result.snippet}</p>
        </div>
      ))}

      <PaginationButtons />
    </div>
  );
}