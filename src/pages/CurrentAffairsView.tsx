import React, { useState, useMemo } from 'react';
import {
  Newspaper,
  Search,
  CheckCircle2,
  Calendar,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Tag
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';

interface CurrentAffairsViewProps {
  onNavigate: (view: string) => void;
}

export const CurrentAffairsView: React.FC<CurrentAffairsViewProps> = ({ onNavigate }) => {
  const { language, currentAffairsData } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(currentAffairsData.map(item => item.category)));
    return ['all', ...unique];
  }, [currentAffairsData]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentAffairsData.filter(item => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.en.toLowerCase().includes(q) ||
        item.title.hi.includes(q) ||
        item.summary.en.toLowerCase().includes(q) ||
        item.summary.hi.includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keyFacts.some(f => f.toLowerCase().includes(q))
      );
    });
  }, [currentAffairsData, selectedCategory, searchQuery]);

  const categoryColor = (cat: string) => {
    switch (cat) {
      case 'Economy':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300';
      case 'Defence':
        return 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300';
      case 'Sports':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300';
      case 'Science & Tech':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300';
      case 'Schemes':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, view: 'dashboard' },
          { label: { en: 'SSC Current Affairs', hi: 'एसएससी समसामयिकी (Current Affairs)' } }
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-indigo-900/50">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-2">
            <Newspaper className="w-3.5 h-3.5" />
            <span>{language === 'hi' ? 'पीआईबी एवं आरबीआई आधारित समसामयिकी' : 'PIB & RBI Grounded Exam Current Affairs'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {language === 'hi' ? 'एसएससी समसामयिकी एवं मुख्य तथ्य (2026)' : 'SSC Current Affairs & Key Exam Facts (2026)'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            {language === 'hi'
              ? 'सीजीएल, सीएचएसएल, सीपीओ, एमटीएस, जीडी एवं जेई परीक्षाओं के लिए भारतीय अर्थव्यवस्था, रक्षा अभ्यास, पुरस्कार, खेल और विज्ञान से जुड़े प्रामाणिक तथ्य।'
              : 'Curated, bilingual exam-oriented briefings on Economy, RBI Policy, Defence Exercises, Sports Awards, ISRO Science & Government Schemes.'}
          </p>
        </div>

        <button
          onClick={() => onNavigate('practice')}
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md self-start md:self-center flex-shrink-0 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>{language === 'hi' ? 'GA प्रश्न अभ्यास करें' : 'Practice GA Questions'}</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat === 'all' ? (language === 'hi' ? 'सभी श्रेणियां' : 'All Categories') : cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? 'विषय, योजना, दर खोजें...' : 'Filter by keyword, RBI, ISRO...'}
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Cards */}
      {filteredItems.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-slate-400">
          <Newspaper className="w-10 h-10 mx-auto mb-2 opacity-40" />
          <p className="text-sm font-semibold">
            {language === 'hi' ? 'चयनित फ़िल्टर से कोई समसामयिकी नहीं मिली।' : 'No current affairs entries match your current filter.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredItems.map(item => (
            <article
              key={item.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${categoryColor(item.category)}`}>
                    <Tag className="w-3 h-3" />
                    <span>{item.category}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {item.title[language]}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.summary[language]}
                </p>

                {/* Key Exam Facts */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'परीक्षा हेतु मुख्य तथ्य' : 'High-Yield Key Facts'}</span>
                  </div>
                  <ul className="space-y-1">
                    {item.keyFacts.map((fact, idx) => (
                      <li key={idx} className="text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exam Relevance */}
                <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 text-xs text-blue-900 dark:text-blue-200">
                  <span className="font-bold">{language === 'hi' ? 'परीक्षा उपयोगिता: ' : 'SSC Exam Relevance: '}</span>
                  {item.examRelevance[language]}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{item.source}</span>
                </span>
                <span>Verified: {item.lastVerified}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
