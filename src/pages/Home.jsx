import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Map, Book, HandCoins, Building2, ChevronDown, ChevronUp } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedArticle, setExpandedArticle] = useState(null);

  const categories = [
    { id: 'admissions', icon: <Map size={28}/>, name: t('admissions') },
    { id: 'academics', icon: <Book size={28}/>, name: t('academics') },
    { id: 'financial_aid', icon: <HandCoins size={28}/>, name: t('financial_aid') },
    { id: 'campus_life', icon: <Building2 size={28}/>, name: t('campus_life') },
  ];

  const mockArticles = [
    { id: 1, title: 'How to apply for Fall 2026', categoryId: 'admissions', content: 'To apply for the Fall 2026 semester, please submit your application through the common university portal by December 1st. Ensure you have your transcripts and recommendation letters ready.' },
    { id: 2, title: 'Admission requirements for international students', categoryId: 'admissions', content: 'International students must provide comprehensive English proficiency scores (TOEFL/IELTS), certified secondary school transcripts, and official proof of financial support. Additional visa processing steps will apply after acceptance.' },
    { id: 3, title: 'How to register for classes', categoryId: 'academics', content: 'Class registration broadly opens on August 15th for the Fall Term. You can instantly enroll using the Student Portal under the "Academics" > "Course Enrollment" tab. Make sure to consult your academic advisor beforehand.' },
    { id: 4, title: 'Academic calendar for 2026-2027', categoryId: 'academics', content: 'The Fall semester strictly begins on September 1st. Midterms are scheduled for mid-October, and final exams will conclude safely by December 20th. Spring classes resume January 10th.' },
    { id: 5, title: 'Applying for scholarships', categoryId: 'financial_aid', content: 'All standard students are automatically considered for merit-based scholarships upon admission. Need-based aid requires intentionally submitting the FAFSA forms by March 1st.' },
    { id: 6, title: 'Payment plans for tuition', categoryId: 'financial_aid', content: 'Tuition can safely be paid in full at the start of the semester or split into a 4-month payment plan. Set up your personalized plan via the Billing section of the Student Portal.' },
    { id: 7, title: 'On-campus housing options', categoryId: 'campus_life', content: 'First-year students are heavily guaranteed traditional dormitories upon early commitment. Upperclassmen can safely apply for suite-style housing or on-campus apartments. The universal housing portal formally opens in April.' },
    { id: 8, title: 'Clubs and student organizations', categoryId: 'campus_life', content: 'With over 200 verified student-run organizations, there is actively something for everyone! Explore the universal directory on the Student Life site and attend the physical club fair in early September.' },
  ];

  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = searchQuery ? article.title.toLowerCase().includes(searchQuery.toLowerCase()) || article.content.toLowerCase().includes(searchQuery.toLowerCase()) : true;
    const matchesCategory = selectedCategory && !searchQuery ? article.categoryId === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const handleCategoryClick = (id) => {
    setExpandedArticle(null); // Reset open articles
    if (selectedCategory === id) {
      setSelectedCategory(null); // toggle off
    } else {
      setSelectedCategory(id);
      setSearchQuery(''); // clear search when selecting category
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setExpandedArticle(null); // Reset open articles on search change
    if (e.target.value) {
      setSelectedCategory(null); // clear category when searching
    }
  }

  const toggleArticle = (id) => {
    if (expandedArticle === id) {
      setExpandedArticle(null);
    } else {
      setExpandedArticle(id);
    }
  }

  return (
    <>
      <section className="hero">
        <h1>{t('hero_title')}</h1>
        <p>{t('hero_subtitle')}</p>
        
        <form className="search-bar" onSubmit={handleSearchSubmit}>
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder={t('search_placeholder')}
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </form>
      </section>

      <section className="categories">
        <h2 className="section-title">{t('categories')}</h2>
        <div className="grid-cards">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className={`card ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => handleCategoryClick(cat.id)}
              style={{ cursor: 'pointer', border: selectedCategory === cat.id ? '2px solid var(--primary)' : '' }}
            >
              <div className="card-icon">
                {cat.icon}
              </div>
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {(searchQuery || selectedCategory) && (
        <section className="search-results" style={{ padding: '0 2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'left' }}>
            {searchQuery ? `Search Results for "${searchQuery}"` : `Articles in ${categories.find(c => c.id === selectedCategory)?.name}`}
          </h2>
          {filteredArticles.length > 0 ? (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {filteredArticles.map(article => (
                <div 
                  key={article.id} 
                  style={{ background: 'var(--surface)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}
                >
                  <div 
                    onClick={() => toggleArticle(article.id)}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', cursor: 'pointer', transition: 'background-color 0.2s', backgroundColor: expandedArticle === article.id ? 'rgba(79, 70, 229, 0.05)' : 'transparent' }}
                  >
                    <span style={{ fontWeight: '500', fontSize: '1.05rem', color: 'var(--text-primary)' }}>{article.title}</span>
                    {expandedArticle === article.id ? (
                      <ChevronUp size={20} style={{ color: 'var(--primary)' }} />
                    ) : (
                      <ChevronDown size={20} style={{ color: 'var(--text-secondary)' }} />
                    )}
                  </div>
                  {expandedArticle === article.id && (
                    <div style={{ padding: '0 1.25rem 1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '-0.25rem' }}>
                      <p>{article.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', marginTop: '2rem' }}>No articles found.</p>
          )}
        </section>
      )}
    </>
  );
}
