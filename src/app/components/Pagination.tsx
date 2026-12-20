import Link from 'next/link'
import { getMessages, translate, type Locale } from '@/lib/i18n'
import { localePath } from '@/lib/locale-path'

type Props = {
  href: string
  page: number
  limit: number
  total: number
  locale: Locale
  paramName?: string
  showLastPage?: boolean
  extraParams?: Record<string, string>
}

export default function Pagination({
  href,
  page,
  limit,
  total,
  locale,
  paramName = 'page',
  showLastPage = false,
  extraParams,
}: Props) {
  if (total <= limit) return null

  const messages = getMessages(locale)
  const pageCount = Math.ceil(total / limit)
  const pageHref = (pageNumber: number) => {
    const params = new URLSearchParams(extraParams)
    params.set(paramName, String(pageNumber))
    return localePath(locale, `${href}?${params.toString()}`)
  }

  return (
    <nav aria-label={messages.paginationLabel} className="my-6 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={pageHref(page - 1)} className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded bg-gray-800 px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-700 sm:px-4">
          {messages.previousPage}
        </Link>
      )}
      <span className="px-2 py-2 text-center text-sm text-gray-400">{translate(locale, 'page', { page })}</span>
      {page * limit < total && (
        <Link href={pageHref(page + 1)} className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded bg-gray-800 px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-700 sm:px-4">
          {messages.nextPage}
        </Link>
      )}
      {showLastPage && page < pageCount && (
        <Link href={pageHref(pageCount)} className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded bg-gray-800 px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-gray-700 sm:px-4">
          {messages.oldestChapters}
        </Link>
      )}
    </nav>
  )
}
