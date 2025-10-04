import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Blog.css';
import Footer from '../components/Footer';

// Import des images
import blog1 from '../assets/pr1.jpg';
import blog2 from '../assets/pr2.jpg';
import blog3 from '../assets/pr3.jpg';
import blog4 from '../assets/pr4.jpg';
import blog5 from '../assets/pr5.jpg';
import blog6 from '../assets/pr6.jpg';

const Blog = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "Modern Living Room Design Trends 2024",
      excerpt: "Discover the latest trends in modern living room design that will transform your space into a contemporary haven.",
      content: "Modern living rooms are embracing minimalist designs with bold accent pieces...",
      image: blog1,
      category: "design",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "5 min read",
      tags: ["design", "living room", "modern", "trends"]
    },
    {
      id: 2,
      title: "Sustainable Furniture: Eco-Friendly Choices",
      excerpt: "Learn about sustainable furniture options that are both stylish and environmentally conscious.",
      content: "Sustainable furniture is becoming increasingly important as we become more aware...",
      image: blog2,
      category: "sustainability",
      author: "Mike Chen",
      date: "2024-01-12",
      readTime: "7 min read",
      tags: ["sustainability", "eco-friendly", "furniture", "green"]
    },
    {
      id: 3,
      title: "Small Space Solutions: Maximizing Your Home",
      excerpt: "Creative ideas for making the most of small spaces with smart furniture choices and design tips.",
      content: "Living in a small space doesn't mean you have to compromise on style or functionality...",
      image: blog3,
      category: "tips",
      author: "Emma Davis",
      date: "2024-01-10",
      readTime: "6 min read",
      tags: ["small space", "tips", "organization", "design"]
    },
    {
      id: 4,
      title: "Color Psychology in Home Decor",
      excerpt: "Understanding how colors affect mood and atmosphere in your home environment.",
      content: "Colors have a profound impact on our emotions and can significantly influence...",
      image: blog4,
      category: "psychology",
      author: "Dr. Lisa Wang",
      date: "2024-01-08",
      readTime: "8 min read",
      tags: ["color", "psychology", "decor", "mood"]
    },
    {
      id: 5,
      title: "Vintage vs Modern: Finding Your Style",
      excerpt: "A comprehensive guide to choosing between vintage and modern furniture styles.",
      content: "The choice between vintage and modern furniture can define your entire home aesthetic...",
      image: blog5,
      category: "style",
      author: "James Wilson",
      date: "2024-01-05",
      readTime: "9 min read",
      tags: ["vintage", "modern", "style", "comparison"]
    },
    {
      id: 6,
      title: "Home Office Setup: Productivity Meets Comfort",
      excerpt: "Essential tips for creating a productive and comfortable home office space.",
      content: "With remote work becoming the norm, having a well-designed home office is crucial...",
      image: blog6,
      category: "office",
      author: "Rachel Green",
      date: "2024-01-03",
      readTime: "6 min read",
      tags: ["home office", "productivity", "work", "comfort"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', count: blogPosts.length },
    { id: 'design', name: 'Design', count: blogPosts.filter(post => post.category === 'design').length },
    { id: 'sustainability', name: 'Sustainability', count: blogPosts.filter(post => post.category === 'sustainability').length },
    { id: 'tips', name: 'Tips', count: blogPosts.filter(post => post.category === 'tips').length },
    { id: 'psychology', name: 'Psychology', count: blogPosts.filter(post => post.category === 'psychology').length },
    { id: 'style', name: 'Style', count: blogPosts.filter(post => post.category === 'style').length },
    { id: 'office', name: 'Office', count: blogPosts.filter(post => post.category === 'office').length }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const handlePostClick = (postId) => {
    navigate(`/blog/${postId}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>

      <div className="blog-container">
        {/* Header */}
        <div className="blog-header">
          <h1>Our Blog</h1>
          <p>Discover the latest trends, tips, and insights in home design and furniture.</p>
        </div>

        <div className="blog-content">
          {/* Sidebar */}
          <div className="blog-sidebar">
            <div className="sidebar-section">
              <h3>Categories</h3>
              <div className="category-list">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">({category.count})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3>Recent Posts</h3>
              <div className="recent-posts">
                {blogPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="recent-post" onClick={() => handlePostClick(post.id)}>
                    <div className="recent-post-image">
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="recent-post-content">
                      <h4>{post.title}</h4>
                      <p>{formatDate(post.date)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3>Newsletter</h3>
              <div className="newsletter-signup">
                <p>Subscribe to our newsletter for the latest updates and exclusive content.</p>
                <form className="newsletter-form">
                  <input type="email" placeholder="Enter your email" />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="blog-main">
            <div className="blog-posts">
              {filteredPosts.map((post) => (
                <article key={post.id} className="blog-post" onClick={() => handlePostClick(post.id)}>
                  <div className="post-image">
                    <img src={post.image} alt={post.title} />
                    <div className="post-category">{post.category}</div>
                  </div>
                  
                  <div className="post-content">
                    <div className="post-meta">
                      <span className="post-author">By {post.author}</span>
                      <span className="post-date">{formatDate(post.date)}</span>
                      <span className="post-read-time">{post.readTime}</span>
                    </div>
                    
                    <h2 className="post-title">{post.title}</h2>
                    <p className="post-excerpt">{post.excerpt}</p>
                    
                    <div className="post-tags">
                      {post.tags.map((tag) => (
                        <span key={tag} className="tag">#{tag}</span>
                      ))}
                    </div>
                    
                    <button className="read-more-btn">Read More</button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="pagination">
              <button className="pagination-btn disabled">Previous</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn">Next</button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Blog;
