import React from 'react';
import { Bot, Sparkles, Zap, Shield, Globe, MessageSquare, ArrowRight, CheckCircle } from 'lucide-react';
import './LandingPage.css';

const LandingPage = ({ onGetStarted }) => {
  const features = [
    {
      icon: <MessageSquare className="feature-icon" />,
      title: "Intelligent Conversations",
      description: "Engage in natural, context-aware conversations powered by advanced AI technology"
    },
    {
      icon: <Zap className="feature-icon" />,
      title: "Lightning Fast",
      description: "Get instant responses with optimized performance and minimal latency"
    },
    {
      icon: <Shield className="feature-icon" />,
      title: "Secure & Private",
      description: "Your data is encrypted and secure with enterprise-grade security measures"
    },
    {
      icon: <Globe className="feature-icon" />,
      title: "Multi-Language Support",
      description: "Communicate seamlessly in multiple languages with accurate translations"
    },
    {
      icon: <Sparkles className="feature-icon" />,
      title: "Smart Suggestions",
      description: "Get intelligent recommendations and helpful suggestions as you chat"
    },
    {
      icon: <Bot className="feature-icon" />,
      title: "24/7 Availability",
      description: "Your AI assistant is always ready to help, any time of day or night"
    }
  ];

  const benefits = [
    "Save time with instant AI-powered responses",
    "Boost productivity with smart automation",
    "Access knowledge from vast information sources",
    "Get creative help for content and ideas"
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-background">
          <div className="hero-circle hero-circle-1"></div>
          <div className="hero-circle hero-circle-2"></div>
          <div className="hero-circle hero-circle-3"></div>
        </div>
        
        <nav className="landing-nav">
          <div className="nav-logo">
            <Bot className="nav-logo-icon" />
            <span className="nav-logo-text">AI Assistant</span>
          </div>
          <div className="nav-buttons">
            <button className="nav-button nav-button-login" onClick={onGetStarted}>
              Login
            </button>
            <button className="nav-button nav-button-signup" onClick={onGetStarted}>
              Sign Up
            </button>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Powered by Advanced AI</span>
          </div>
          
          <h1 className="hero-title">
            Your Intelligent
            <span className="hero-title-gradient"> AI Companion</span>
          </h1>
          
          <p className="hero-description">
            Experience the future of conversation with our cutting-edge AI assistant.
            Get instant answers, creative solutions, and intelligent insights at your fingertips.
          </p>
          
          <div className="hero-cta">
            <button className="cta-button cta-button-primary" onClick={onGetStarted}>
              Get Started Free
              <ArrowRight size={20} />
            </button>
            <button className="cta-button cta-button-secondary">
              Watch Demo
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">1M+</div>
              <div className="stat-label">Conversations</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-subtitle">
            Everything you need for intelligent conversations and productivity
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-container">
          <div className="benefits-content">
            <h2 className="benefits-title">Why Choose Our AI Assistant?</h2>
            <p className="benefits-subtitle">
              Join thousands of users who are already experiencing the benefits
            </p>
            
            <div className="benefits-list">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <CheckCircle className="benefit-check" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <button className="benefits-cta" onClick={onGetStarted}>
              Start Your Journey
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="benefits-visual">
            <div className="visual-chat-bubble visual-bubble-1">
              <Bot size={24} />
              <div className="bubble-content">
                <div className="bubble-text">How can I help you today?</div>
                <div className="bubble-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
            
            <div className="visual-chat-bubble visual-bubble-2">
              <div className="bubble-content">
                <div className="bubble-text">Tell me about AI technology</div>
              </div>
            </div>
            
            <div className="visual-chat-bubble visual-bubble-3">
              <Bot size={24} />
              <div className="bubble-content">
                <div className="bubble-text">AI technology is transforming...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Get Started?</h2>
          <p className="cta-subtitle">
            Join our community and experience the power of AI assistance
          </p>
          <button className="cta-final-button" onClick={onGetStarted}>
            Create Your Free Account
            <ArrowRight size={22} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Bot size={32} />
            <span>AI Assistant</span>
          </div>
          <p className="footer-text">
            © 2026 AI Assistant. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
