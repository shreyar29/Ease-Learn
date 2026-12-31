import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseIcon from '../components/CourseIcon';
import './AllCourses.css';

const LEVEL_OPTIONS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced', 'Professional'];

const LEVEL_ORDER = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Professional: 4,
};

const AllCourses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All Levels');
  const [sortBy, setSortBy] = useState('recommended');

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/courses');
      setCourses(Array.isArray(data.courses) ? data.courses : []);
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        setCategories(data.categories);
      }
    } catch (err) {
      setError(err.message || 'Unable to load courses from the server.');
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const levelCounts = useMemo(() => {
    const counts = { Beginner: 0, Intermediate: 0, Advanced: 0, Professional: 0 };
    courses.forEach((c) => {
      if (counts[c.level] !== undefined) counts[c.level] += 1;
    });
    return counts;
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((course) => {
      if (activeCategory !== 'All' && course.category !== activeCategory) return false;
      if (activeLevel !== 'All Levels' && course.level !== activeLevel) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        (course.summary || '').toLowerCase().includes(q) ||
        (course.category || '').toLowerCase().includes(q) ||
        (course.level || '').toLowerCase().includes(q) ||
        (course.instructor || '').toLowerCase().includes(q) ||
        (course.skills || []).some((s) => s.toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    if (sortBy === 'level-asc') {
      sorted.sort(
        (a, b) => (LEVEL_ORDER[a.level] || 99) - (LEVEL_ORDER[b.level] || 99) || (a.weeks || 0) - (b.weeks || 0)
      );
    } else if (sortBy === 'level-desc') {
      sorted.sort(
        (a, b) => (LEVEL_ORDER[b.level] || 0) - (LEVEL_ORDER[a.level] || 0) || (b.weeks || 0) - (a.weeks || 0)
      );
    } else if (sortBy === 'shortest') {
      sorted.sort((a, b) => (a.weeks || 0) - (b.weeks || 0));
    } else if (sortBy === 'az') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [courses, search, activeCategory, activeLevel, sortBy]);

  const hasActiveFilters =
    search.trim() !== '' || activeCategory !== 'All' || activeLevel !== 'All Levels';

  const clearFilters = () => {
    setSearch('');
    setActiveCategory('All');
    setActiveLevel('All Levels');
    setSortBy('recommended');
  };

  return (
    <div className="el-catalog-page">
      <Navbar />

      <section className="el-catalog-hero">
        <div className="el-catalog-hero__grid" aria-hidden="true" />
        <div className="el-catalog-container el-catalog-hero__inner">
          <div>
            <p className="el-catalog-kicker">Computer Science &amp; Applications</p>
            <h1>Explore our full CS curriculum</h1>
            <p className="el-catalog-sub">
              Structured courses spanning programming fundamentals, web engineering, databases, AI,
              cloud infrastructure, cybersecurity, and system design—served live from the database.
            </p>
          </div>

          <div className="el-catalog-stats">
            <div className="el-stat-pill">
              <strong>{courses.length}</strong>
              <span>CS Courses</span>
            </div>
            <div className="el-stat-pill">
              <strong>{levelCounts.Beginner}</strong>
              <span>Beginner</span>
            </div>
            <div className="el-stat-pill">
              <strong>{levelCounts.Intermediate}</strong>
              <span>Intermediate</span>
            </div>
            <div className="el-stat-pill">
              <strong>{levelCounts.Advanced + levelCounts.Professional}</strong>
              <span>Adv &amp; Pro</span>
            </div>
          </div>
        </div>
      </section>

      <main className="el-catalog-main">
        <div className="el-catalog-container">
          <div className="el-controls-card">
            <div className="el-controls-top">
              <div className="el-catalog-search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by topic, skill (React, SQL, Docker, RAG), or instructor..."
                  aria-label="Search computer science courses"
                />
              </div>

              <div className="el-sort-wrap">
                <label htmlFor="course-sort">Sort</label>
                <select
                  id="course-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="level-asc">Level: Beginner → Pro</option>
                  <option value="level-desc">Level: Pro → Beginner</option>
                  <option value="shortest">Duration: Shortest first</option>
                  <option value="az">Title: A → Z</option>
                </select>
              </div>
            </div>

            <div className="el-pill-row" role="tablist" aria-label="Filter by CS category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`el-cat-pill ${activeCategory === category ? 'el-cat-pill--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="el-controls-bottom">
              <div className="el-level-row" role="tablist" aria-label="Filter by difficulty level">
                {LEVEL_OPTIONS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    role="tab"
                    aria-selected={activeLevel === level}
                    className={`el-level-pill ${
                      activeLevel === level ? 'el-level-pill--active' : ''
                    }`}
                    onClick={() => setActiveLevel(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <div className="el-result-meta">
                <span>
                  Showing <strong>{filteredCourses.length}</strong> of {courses.length}
                </span>
                {hasActiveFilters && (
                  <button type="button" className="el-clear-btn" onClick={clearFilters}>
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {loading ? (
            <div className="el-catalog-empty">
              <h3>Loading live courses...</h3>
              <p>Fetching Computer Science courses from the database.</p>
            </div>
          ) : error ? (
            <div className="el-catalog-empty" role="alert">
              <h3>Unable to load courses</h3>
              <p>{error}</p>
              <button type="button" className="el-empty-btn" onClick={fetchCourses}>
                Retry
              </button>
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="el-courses-grid">
              {filteredCourses.map((course) => (
                <article key={course._id || course.slug} className="el-course-card">
                  <div className={`el-course-card__banner el-course-card__banner--${course.accent || 'cobalt'}`}>
                    <div className="el-course-card__banner-grid" aria-hidden="true" />
                    <span className="el-course-card__icon">
                      <CourseIcon name={course.iconKey} />
                    </span>
                    <div className="el-course-card__badges">
                      <span className={`el-badge-level el-badge-level--${(course.level || 'beginner').toLowerCase()}`}>
                        {course.level}
                      </span>
                    </div>
                  </div>

                  <div className="el-course-card__body">
                    <p className="el-course-card__cat">{course.category}</p>
                    <h2 className="el-course-card__title">{course.title}</h2>
                    <p className="el-course-card__desc">{course.summary}</p>

                    {course.skills?.length > 0 && (
                      <div className="el-course-skills">
                        {course.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    )}

                    <div className="el-course-meta">
                      <span>{course.lessonCount} lessons</span>
                      <span>·</span>
                      <span>{course.quizCount} quiz questions</span>
                      <span>·</span>
                      <span>{course.duration}</span>
                    </div>

                    <div className="el-course-card__footer">
                      <span className="el-course-instructor">
                        <span className="el-inst-avatar" aria-hidden="true">
                          {(course.instructor || 'E').charAt(0)}
                        </span>
                        {course.instructor}
                      </span>

                      <Link to={`/courses/${course.slug || course._id}`} className="el-course-cta">
                        View course
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="el-catalog-empty">
              <h3>{courses.length === 0 ? 'No courses published yet' : 'No matching CS courses found'}</h3>
              <p>
                {courses.length === 0
                  ? 'Start MongoDB and run npm run seed inside backend/ to populate the 16 CS courses.'
                  : 'Try broadening your search or clearing the category/level filters.'}
              </p>
              {hasActiveFilters && (
                <button type="button" className="el-empty-btn" onClick={clearFilters}>
                  Reset all filters
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AllCourses;
