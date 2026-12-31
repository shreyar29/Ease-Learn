import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected display error occurred.',
    };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', error, info);
  }

  handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '32px 20px',
            background: '#f5f9ff',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            color: '#0b1f3a',
          }}
          role="alert"
        >
          <div
            style={{
              maxWidth: 460,
              width: '100%',
              padding: '36px 32px',
              borderRadius: 20,
              background: '#ffffff',
              border: '1px solid #dfe9f4',
              boxShadow: '0 20px 50px rgba(11, 31, 58, 0.08)',
              textAlign: 'center',
            }}
          >
            <h1 style={{ margin: '0 0 10px', fontSize: '1.5rem' }}>Something went wrong</h1>
            <p style={{ margin: '0 0 22px', color: '#52657e', fontSize: '0.94rem', lineHeight: 1.55 }}>
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                height: 42,
                padding: '0 22px',
                border: 0,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #0066cc 0%, #008ce0 100%)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
