import Link from 'next/link';
import PaginationButtons from './PaginationButtons';

export default function ImageSearchResults({ results }) {
  return (
    <div className='sm:pb-24 pb-40 mt-4'>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-3'>
        {results.map((result) => (
          <div className='mb-8' key={result.position}>
            <div className='group'>
              <Link href={result.link} target="_blank">
                <img
                  src={result.thumbnail}
                  alt={result.title}
                  className='h-60 group-hover:shadow-xl w-full object-cover transition-shadow duration-300 rounded'
                />
              </Link>

              <Link href={result.link} target="_blank">
                <h2 className='group-hover:underline truncate text-lg font-medium mt-2'>
                  {result.title}
                </h2>
              </Link>

              <p className='truncate text-gray-600 text-sm'>
                {result.source || result.link}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className='ml-16'>
        <PaginationButtons />
      </div>
    </div>
  );
}