import { useState } from "react"
import { Shield, Search, FileText, Wallet, LogOut, Menu, X, ChevronDown } from "lucide-react"

// Mock functions - replace with your actual implementations
const shortenAddress = (address) => {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function Navbar({ 
  account = "0x1234567890abcdef1234567890abcdef12345678", 
  onConnect = () => {}, 
  onDisconnect = () => {}, 
  isConnecting = false,
  currentPath = "/" 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleNavigation = (path) => {
    setMobileMenuOpen(false)
    // Add your navigation logic here
  }

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account)
      // You could add a toast notification here
    }
  }

  return (
    <>
      <nav style={{
        background: 'rgba(10, 14, 39, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(100, 200, 255, 0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '2rem'
        }}>
          {/* Logo */}
          <a href="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            padding: '0.5rem'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
          }}>
            <div style={{
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(100, 200, 255, 0.3)'
            }}>
              <Shield size={26} color="#0a0e27" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
                lineHeight: 1
              }}>
                ChainWatch
              </div>
              <div style={{
                fontSize: '0.7rem',
                color: '#64c8ff',
                fontWeight: 600,
                letterSpacing: '0.5px',
                marginTop: '2px'
              }}>
                SECURITY HUB
              </div>
            </div>
          </a>

          {/* Desktop Menu */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flex: 1,
            justifyContent: 'center'
          }}
          className="desktop-menu">
            <a
              href="/"
               
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.25rem',
                borderRadius: '0.75rem',
                textDecoration: 'none',
                color: currentPath === '/' ? '#64c8ff' : '#94a3b8',
                background: currentPath === '/' ? 'rgba(100, 200, 255, 0.15)' : 'transparent',
                border: currentPath === '/' ? '1px solid rgba(100, 200, 255, 0.3)' : '1px solid transparent',
                fontWeight: 600,
                fontSize: '0.95rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                if (currentPath !== '/') {
                  e.currentTarget.style.background = 'rgba(100, 200, 255, 0.1)'
                  e.currentTarget.style.color = '#64c8ff'
                }
              }}
              onMouseLeave={(e) => {
                if (currentPath !== '/') {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#94a3b8'
                }
              }}
            >
              <Search size={18} />
              Threat Check
            </a>

            <a
              href="/report"
             
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.25rem',
                borderRadius: '0.75rem',
                textDecoration: 'none',
                color: currentPath === '/report' ? '#64c8ff' : '#94a3b8',
                background: currentPath === '/report' ? 'rgba(100, 200, 255, 0.15)' : 'transparent',
                border: currentPath === '/report' ? '1px solid rgba(100, 200, 255, 0.3)' : '1px solid transparent',
                fontWeight: 600,
                fontSize: '0.95rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                if (currentPath !== '/report') {
                  e.currentTarget.style.background = 'rgba(100, 200, 255, 0.1)'
                  e.currentTarget.style.color = '#64c8ff'
                }
              }}
              onMouseLeave={(e) => {
                if (currentPath !== '/report') {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#94a3b8'
                }
              }}
            >
              <FileText size={18} />
              Report Threat
            </a>
          </div>

          {/* Wallet Section */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-menu">
            {account ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1.25rem',
                    background: 'linear-gradient(135deg, rgba(100, 200, 255, 0.15) 0%, rgba(167, 139, 250, 0.15) 100%)',
                    border: '1px solid rgba(100, 200, 255, 0.3)',
                    borderRadius: '0.75rem',
                    color: '#e2e8f0',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '0.95rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(100, 200, 255, 0.25) 0%, rgba(167, 139, 250, 0.25) 100%)'
                    e.currentTarget.style.borderColor = 'rgba(100, 200, 255, 0.5)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(100, 200, 255, 0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(100, 200, 255, 0.15) 0%, rgba(167, 139, 250, 0.15) 100%)'
                    e.currentTarget.style.borderColor = 'rgba(100, 200, 255, 0.3)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#10b981',
                    boxShadow: '0 0 8px #10b981'
                  }} />
                  <Wallet size={18} style={{ color: '#64c8ff' }} />
                  <span style={{ fontFamily: 'monospace' }}>{shortenAddress(account)}</span>
                  <ChevronDown size={16} style={{
                    transition: 'transform 0.3s ease',
                    transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                  }} />
                </button>

                {dropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.5rem)',
                    right: 0,
                    background: 'rgba(15, 23, 42, 0.98)',
                    border: '1px solid rgba(100, 200, 255, 0.3)',
                    borderRadius: '0.75rem',
                    padding: '0.5rem',
                    minWidth: '220px',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                    animation: 'dropdownSlide 0.2s ease'
                  }}>
                    <button
                      onClick={copyAddress}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem 1rem',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '0.5rem',
                        color: '#94a3b8',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        fontSize: '0.9rem',
                        fontWeight: 500
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(100, 200, 255, 0.1)'
                        e.currentTarget.style.color = '#64c8ff'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = '#94a3b8'
                      }}
                    >
                      <Wallet size={16} />
                      Copy Address
                    </button>
                    <div style={{
                      height: '1px',
                      background: 'rgba(100, 200, 255, 0.1)',
                      margin: '0.5rem 0'
                    }} />
                    <button
                      onClick={() => {
                        setDropdownOpen(false)
                        onDisconnect()
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem 1rem',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: '0.5rem',
                        color: '#ef4444',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        fontSize: '0.9rem',
                        fontWeight: 500
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                      }}
                    >
                      <LogOut size={16} />
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onConnect}
                disabled={isConnecting}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.875rem 1.75rem',
                  background: isConnecting ? '#4a5568' : 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  color: '#0a0e27',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: isConnecting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: isConnecting ? 'none' : '0 8px 20px rgba(100, 200, 255, 0.3)',
                  opacity: isConnecting ? 0.6 : 1
                }}
                onMouseEnter={(e) => {
                  if (!isConnecting) {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(100, 200, 255, 0.4)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(100, 200, 255, 0.3)'
                }}
              >
                <Wallet size={20} />
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              padding: '0.75rem',
              background: 'rgba(100, 200, 255, 0.1)',
              border: '1px solid rgba(100, 200, 255, 0.3)',
              borderRadius: '0.75rem',
              color: '#64c8ff',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            className="mobile-menu-button"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{
            padding: '1rem 2rem',
            background: 'rgba(15, 23, 42, 0.98)',
            borderTop: '1px solid rgba(100, 200, 255, 0.2)',
            animation: 'slideDown 0.3s ease'
          }}
          className="mobile-menu">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <a
                href="/"
                
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  color: currentPath === '/' ? '#64c8ff' : '#94a3b8',
                  background: currentPath === '/' ? 'rgba(100, 200, 255, 0.15)' : 'transparent',
                  border: '1px solid ' + (currentPath === '/' ? 'rgba(100, 200, 255, 0.3)' : 'transparent'),
                  fontWeight: 600,
                  fontSize: '1rem'
                }}
              >
                <Search size={20} />
                Threat Check
              </a>

              <a
                href="/report"
                onClick={(e) => { e.preventDefault(); handleNavigation('/report') }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  color: currentPath === '/report' ? '#64c8ff' : '#94a3b8',
                  background: currentPath === '/report' ? 'rgba(100, 200, 255, 0.15)' : 'transparent',
                  border: '1px solid ' + (currentPath === '/report' ? 'rgba(100, 200, 255, 0.3)' : 'transparent'),
                  fontWeight: 600,
                  fontSize: '1rem'
                }}
              >
                <FileText size={20} />
                Report Threat
              </a>
            </div>

            {account ? (
              <div style={{
                background: 'rgba(100, 200, 255, 0.1)',
                border: '1px solid rgba(100, 200, 255, 0.3)',
                borderRadius: '0.75rem',
                padding: '1rem'
              }}>
                <div style={{
                  color: '#94a3b8',
                  fontSize: '0.8rem',
                  marginBottom: '0.5rem',
                  fontWeight: 600
                }}>
                  CONNECTED WALLET
                </div>
                <div style={{
                  color: '#64c8ff',
                  fontFamily: 'monospace',
                  fontSize: '0.95rem',
                  marginBottom: '1rem',
                  fontWeight: 600
                }}>
                  {shortenAddress(account)}
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onDisconnect()
                  }}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '0.5rem',
                    color: '#ef4444',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <LogOut size={18} />
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  onConnect()
                }}
                disabled={isConnecting}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  color: '#0a0e27',
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: isConnecting ? 'not-allowed' : 'pointer',
                  opacity: isConnecting ? 0.6 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem'
                }}
              >
                <Wallet size={20} />
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Dropdown Click Outside Handler */}
      {dropdownOpen && (
        <div
          onClick={() => setDropdownOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999
          }}
        />
      )}

      <style>{`
        @media (max-width: 968px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-button {
            display: block !important;
          }
        }

        @keyframes dropdownSlide {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }
      `}</style>
    </>
  )
}

export default Navbar