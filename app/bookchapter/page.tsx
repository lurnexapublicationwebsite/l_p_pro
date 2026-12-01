import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  Building2,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Hash,
  Link2,
  Quote,
  Users,
} from 'lucide-react';
import NavigationPage from '@/components/Home/nav/page';
import FooterSection from '@/components/Home/FooterSection';

// Unlisted page: reachable only by direct URL (https://www.lurnexa.in/bookchapter).
// Not linked from navigation, excluded from the sitemap, and marked noindex.
// Serves as the landing page for book-chapter DOI registration.

export const metadata: Metadata = {
  title: 'Book Chapters',
  description: 'Book chapters published by Lurnexa Publications.',
  robots: { index: false, follow: false, nocache: true },
};

type BookChapter = {
  title: string;
  subtitle?: string;
  isbn: string;
  doi: string;
  editors: string[];
  cover: string;
  publisher: string;
  year: number;
  /** Public path to the PDF, e.g. '/bookchapters/xyz.pdf'. Leave undefined until the PDF is ready. */
  pdf?: string;
};

const bookChapters: BookChapter[] = [
  {
    title: 'Quantum Computing and Emerging Technologies',
    subtitle: 'AICTE VAANI Sponsored Two-Day Conference · JAIN (Deemed-to-be University)',
    isbn: '978-81-185031-0-1',
    doi: '10.68325/bookchapter2601',
    editors: [
      'Dr. Manoj Kapil',
      'Dr. J. Anitha Josephine',
      'Dr. Garima Sinha',
      'Dr. B. Narmada',
    ],
    cover: '/bookchapters/quantum-computing-emerging-technologies.jpeg',
    publisher: 'Lurnexa Publications',
    year: 2026,
    pdf: '/bookchapters/quantum-computing-emerging-technologies.pdf',
  },
];

function Citation({ book }: { book: BookChapter }) {
  return (
    <>
      {book.editors.join(', ')} (Eds.). ({book.year}). <em>{book.title}</em>. {book.publisher}.{' '}
      <a href={`https://doi.org/${book.doi}`} className="text-indigo-700 hover:underline whitespace-nowrap">
        https://doi.org/{book.doi}
      </a>
    </>
  );
}

export default function BookChapterPage() {
  return (
    <>
      <NavigationPage />
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-white border-b border-slate-200 pt-36 pb-16">
          <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="relative max-w-6xl mx-auto px-4 md:px-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-fuchsia-400" />
              <span className="inline-flex items-center gap-2 text-[11px] uppercase font-bold tracking-[0.3em] text-fuchsia-600">
                <BookOpen size={13} /> Publications
              </span>
              <span className="h-px w-10 bg-fuchsia-400" />
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
              Book{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
                Chapters
              </span>
            </h1>
            <p className="mt-5 max-w-2xl mx-auto text-sm md:text-base text-slate-600 leading-relaxed">
              Edited volumes and conference book chapters, each registered with a persistent
              Digital Object Identifier (DOI).
            </p>
          </div>
        </section>

        <main className="relative max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-20 space-y-10">
          {bookChapters.map((book) => {
            const doiUrl = `https://doi.org/${book.doi}`;
            return (
              <article
                key={book.doi}
                id={book.doi.split('/').pop()}
                className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-xl shadow-indigo-900/5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
              >
                {/* Cover + actions */}
                <div className="lg:col-span-4 flex flex-col items-center">
                  <div className="relative w-full max-w-xs aspect-[1912/2560] rounded-2xl shadow-2xl shadow-indigo-900/20 border border-slate-200/60 overflow-hidden group">
                    <Image
                      src={book.cover}
                      alt={`Cover of ${book.title}`}
                      fill
                      sizes="(max-width: 1024px) 320px, 300px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      priority
                    />
                    <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/25 via-black/10 to-transparent" />
                  </div>

                  <div className="w-full max-w-xs mt-6 space-y-2.5">
                    {book.pdf ? (
                      <a
                        href={book.pdf}
                        download
                        className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.99]"
                      >
                        <Download size={16} /> Download PDF
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="w-full bg-slate-100 text-slate-500 font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 border border-slate-200 cursor-not-allowed"
                      >
                        <Clock size={16} /> PDF Coming Soon
                      </button>
                    )}
                    {book.pdf && (
                      <a
                        href={book.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 border border-indigo-200/80 transition-all"
                      >
                        <FileText size={15} /> Read Online
                      </a>
                    )}
                    <a
                      href={doiUrl}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
                    >
                      <ExternalLink size={15} /> View via DOI
                    </a>
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-8 space-y-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-[11px] font-bold text-fuchsia-700 uppercase tracking-wider bg-fuchsia-50 px-2.5 py-0.5 rounded border border-fuchsia-200/50">
                        Book Chapter
                      </span>
                      <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200/50">
                        Edited Volume
                      </span>
                      <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                        {book.year}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                      {book.title}
                    </h2>
                    {book.subtitle && (
                      <p className="mt-2 text-sm text-slate-500 font-medium">{book.subtitle}</p>
                    )}
                  </div>

                  {/* Editors */}
                  <div>
                    <h3 className="flex items-center gap-2 text-[11px] uppercase font-bold text-slate-500 tracking-[0.15em] mb-3">
                      <Users size={14} className="text-fuchsia-600" /> Edited by
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                      {book.editors.map((editor) => (
                        <li
                          key={editor}
                          className="pl-3 border-l-2 border-fuchsia-500 text-[15px] font-semibold text-slate-800"
                        >
                          {editor}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bibliographic information */}
                  <div className="rounded-2xl border border-slate-200 overflow-hidden">
                    <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
                      <h3 className="flex items-center gap-2 text-[11px] uppercase font-bold text-slate-600 tracking-[0.15em]">
                        <BookOpen size={14} className="text-fuchsia-600" /> Bibliographic Information
                      </h3>
                    </div>
                    <dl className="divide-y divide-slate-100 text-sm">
                      {[
                        { icon: Link2, label: 'DOI', value: (
                          <a href={doiUrl} className="font-semibold text-indigo-700 hover:text-fuchsia-600 hover:underline">
                            https://doi.org/<wbr />
                            <span className="whitespace-nowrap">{book.doi}</span>
                          </a>
                        ) },
                        { icon: Hash, label: 'ISBN', value: <span className="font-semibold text-slate-900 tabular-nums">{book.isbn}</span> },
                        { icon: Building2, label: 'Publisher', value: <span className="font-semibold text-slate-900">{book.publisher}</span> },
                        { icon: Calendar, label: 'Year', value: <span className="font-semibold text-slate-900">{book.year}</span> },
                        { icon: FileText, label: 'Type', value: <span className="font-semibold text-slate-900">Edited Book (Conference Proceedings)</span> },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="grid grid-cols-1 gap-1 sm:grid-cols-[9rem_1fr] sm:gap-0 sm:items-center px-5 py-3">
                          <dt className="flex items-center gap-2 text-xs uppercase font-bold text-slate-500 tracking-wider">
                            <Icon size={13} className="text-fuchsia-600" /> {label}
                          </dt>
                          <dd className="min-w-0">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Citation */}
                  <div className="rounded-2xl border border-slate-200 border-l-4 border-l-indigo-600 bg-white p-5">
                    <h3 className="flex items-center gap-2 text-[11px] uppercase font-bold text-indigo-700 tracking-[0.15em] mb-2">
                      <Quote size={14} /> How to Cite
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed"><Citation book={book} /></p>
                  </div>
                </div>
              </article>
            );
          })}

          <p className="text-center text-xs text-slate-500">
            For queries about these publications, please{' '}
            <Link href="/contact" className="font-semibold text-fuchsia-600 hover:underline">
              contact Lurnexa Publications
            </Link>
            .
          </p>
        </main>
      </div>
      <FooterSection />
    </>
  );
}
