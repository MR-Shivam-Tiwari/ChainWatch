import { useState } from "react"
import { Search, Shield, AlertTriangle, CheckCircle, Clock, User, Hash, AlertOctagon, Info, History, TrendingUp } from "lucide-react"

// Mock functions - replace with your actual implementations
const validateIdentifier = (id) => {
  return id && (id.startsWith("0x") || id.startsWith("http"));
}

const checkThreatStatus = async (identifier) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  // Mock response - replace with actual API call
  const isThreat = Math.random() > 0.5;
  return {
    isThreat,
    identifier,
    threatType: isThreat ? "Phishing" : null,
    reportCount: isThreat ? Math.floor(Math.random() * 10) + 1 : 0,
    lastReported: isThreat ? new Date().toLocaleDateString() : null,
    reporter: isThreat ? "0x1234...5678" : null,
    confidence: isThreat ? (Math.random() * 30 + 70).toFixed(1) : 100
  };
}

function CheckPage({ account = "0x1234...5678" }) {
  const [identifier, setIdentifier] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [recentChecks, setRecentChecks] = useState([])

  const handleCheck = async () => {
    setError("")
    setResult(null)

    if (!identifier.trim()) {
      setError("Please enter an address or URL")
      return
    }

    if (!validateIdentifier(identifier)) {
      setError("Invalid address or URL format")
      return
    }

    setLoading(true)
    try {
      const threatData = await checkThreatStatus(identifier)
      setResult(threatData)
      
      // Add to recent checks
      setRecentChecks(prev => {
        const newChecks = [{ ...threatData, timestamp: Date.now() }, ...prev.slice(0, 4)]
        return newChecks
      })
    } catch (err) {
      setError(err.message || "Error checking threat status")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleCheck()
    }
  }

  const quickCheck = (id) => {
    setIdentifier(id)
    setResult(null)
    setError("")
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f172a 100%)',
      padding: '2rem 1rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Search size={48} style={{ color: '#64c8ff' }} />
            <h1 style={{
              fontSize: '3rem',
              margin: 0,
              background: 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 800
            }}>
              Threat Intelligence Check
            </h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '1.2rem', margin: 0 }}>
            Verify if an address or URL has been flagged as malicious
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1fr' : '1fr', gap: '2rem' }}>
          {/* Left Column - Search */}
          <div>
            {/* Search Card */}
            <div style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(100, 200, 255, 0.2)',
              borderRadius: '1.5rem',
              padding: '2.5rem',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
              marginBottom: '2rem'
            }}>
              <h2 style={{ 
                color: '#e2e8f0', 
                marginBottom: '1.5rem', 
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <Shield size={24} style={{ color: '#64c8ff' }} />
                Security Scanner
              </h2>

              <div style={{ position: 'relative', marginBottom: '1rem' }}>
                <Search size={20} style={{
                  position: 'absolute',
                  left: '1.25rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64c8ff',
                  zIndex: 1
                }} />
                <input
                  type="text"
                  placeholder="Enter Ethereum address (0x...) or URL (https://...)"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '2px solid rgba(100, 200, 255, 0.3)',
                    color: '#e2e8f0',
                    padding: '1rem 1rem 1rem 3.5rem',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#64c8ff'
                    e.target.style.background = 'rgba(100, 200, 255, 0.05)'
                    e.target.style.boxShadow = '0 0 0 4px rgba(100, 200, 255, 0.1)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(100, 200, 255, 0.3)'
                    e.target.style.background = 'rgba(15, 23, 42, 0.6)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>

              <button
                onClick={handleCheck}
                disabled={loading || !identifier.trim()}
                style={{
                  width: '100%',
                  padding: '1rem 2rem',
                  background: loading ? '#4a5568' : 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
                  color: '#0a0e27',
                  border: 'none',
                  borderRadius: '0.75rem',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  cursor: loading || !identifier.trim() ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: loading ? 'none' : '0 10px 30px rgba(100, 200, 255, 0.3)',
                  opacity: loading || !identifier.trim() ? 0.6 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem'
                }}
                onMouseEnter={(e) => {
                  if (!loading && identifier.trim()) {
                    e.target.style.transform = 'translateY(-2px)'
                    e.target.style.boxShadow = '0 15px 40px rgba(100, 200, 255, 0.4)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = '0 10px 30px rgba(100, 200, 255, 0.3)'
                }}
              >
                {loading ? (
                  <>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '3px solid rgba(10, 14, 39, 0.3)',
                      borderTopColor: '#0a0e27',
                      borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite'
                    }} />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Search size={20} />
                    Scan for Threats
                  </>
                )}
              </button>

              {error && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#fca5a5',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  marginTop: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <AlertTriangle size={20} />
                  {error}
                </div>
              )}

              {!account && (
                <div style={{
                  background: 'rgba(251, 191, 36, 0.1)',
                  border: '1px solid rgba(251, 191, 36, 0.3)',
                  color: '#fbbf24',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  marginTop: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <Info size={20} />
                  Connect your wallet to submit new reports
                </div>
              )}
            </div>

            {/* Recent Checks */}
            {recentChecks.length > 0 && (
              <div style={{
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(100, 200, 255, 0.2)',
                borderRadius: '1.5rem',
                padding: '2rem',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
              }}>
                <h3 style={{
                  color: '#e2e8f0',
                  marginBottom: '1rem',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <History size={20} style={{ color: '#64c8ff' }} />
                  Recent Checks
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {recentChecks.map((check, idx) => (
                    <button
                      key={idx}
                      onClick={() => quickCheck(check.identifier)}
                      style={{
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: `1px solid ${check.isThreat ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                        color: '#e2e8f0',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'rgba(100, 200, 255, 0.05)'
                        e.target.style.borderColor = check.isThreat ? 'rgba(239, 68, 68, 0.5)' : 'rgba(16, 185, 129, 0.5)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'rgba(15, 23, 42, 0.6)'
                        e.target.style.borderColor = check.isThreat ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'
                      }}
                    >
                      {check.isThreat ? <AlertOctagon size={18} color="#ef4444" /> : <CheckCircle size={18} color="#10b981" />}
                      <span style={{ fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {check.identifier}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          {result && (
            <div style={{
              background: result.isThreat 
                ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(15, 23, 42, 0.8) 100%)'
                : 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(15, 23, 42, 0.8) 100%)',
              border: result.isThreat 
                ? '2px solid rgba(239, 68, 68, 0.4)'
                : '2px solid rgba(16, 185, 129, 0.4)',
              borderRadius: '1.5rem',
              padding: '2.5rem',
              backdropFilter: 'blur(10px)',
              boxShadow: result.isThreat
                ? '0 20px 60px rgba(239, 68, 68, 0.2)'
                : '0 20px 60px rgba(16, 185, 129, 0.2)',
              animation: 'slideIn 0.4s ease',
              position: 'sticky',
              top: '2rem'
            }}>
              {/* Result Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                marginBottom: '2rem',
                paddingBottom: '2rem',
                borderBottom: `2px solid ${result.isThreat ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: result.isThreat 
                    ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(239, 68, 68, 0.05) 100%)'
                    : 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0.05) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {result.isThreat 
                    ? <AlertOctagon size={40} color="#ef4444" />
                    : <CheckCircle size={40} color="#10b981" />
                  }
                </div>
                <div style={{ flex: 1 }}>
                  <h2 style={{
                    fontSize: '2rem',
                    margin: '0 0 0.5rem 0',
                    color: result.isThreat ? '#fca5a5' : '#6ee7b7',
                    fontWeight: 800
                  }}>
                    {result.isThreat ? '⚠️ Threat Detected' : '✅ Safe to Use'}
                  </h2>
                  <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.95rem' }}>
                    {result.isThreat 
                      ? 'This address/URL has been flagged as malicious'
                      : 'No threats detected in our database'
                    }
                  </p>
                </div>
              </div>

              {/* Confidence Score */}
              {result.isThreat && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 600 }}>Threat Confidence</span>
                    <span style={{ color: '#ef4444', fontSize: '1.5rem', fontWeight: 800 }}>{result.confidence}%</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${result.confidence}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #ef4444 0%, #f87171 100%)',
                      borderRadius: '4px',
                      transition: 'width 0.6s ease'
                    }} />
                  </div>
                </div>
              )}

              {/* Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(100, 200, 255, 0.2)',
                  borderRadius: '0.75rem',
                  padding: '1.25rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    marginBottom: '0.75rem'
                  }}>
                    <Hash size={18} style={{ color: '#64c8ff' }} />
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>IDENTIFIER</span>
                  </div>
                  <div style={{
                    color: '#e2e8f0',
                    fontSize: '0.95rem',
                    wordBreak: 'break-all',
                    fontFamily: 'monospace',
                    background: 'rgba(0, 0, 0, 0.2)',
                    padding: '0.75rem',
                    borderRadius: '0.5rem'
                  }}>
                    {result.identifier}
                  </div>
                </div>

                {result.isThreat && (
                  <>
                    <div style={{
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(100, 200, 255, 0.2)',
                      borderRadius: '0.75rem',
                      padding: '1.25rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.75rem'
                      }}>
                        <AlertTriangle size={18} style={{ color: '#f59e0b' }} />
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>THREAT TYPE</span>
                      </div>
                      <div style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        background: 'rgba(239, 68, 68, 0.2)',
                        color: '#fca5a5',
                        borderRadius: '0.5rem',
                        fontSize: '0.95rem',
                        fontWeight: 700
                      }}>
                        {result.threatType}
                      </div>
                    </div>

                    <div style={{
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(100, 200, 255, 0.2)',
                      borderRadius: '0.75rem',
                      padding: '1.25rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.75rem'
                      }}>
                        <TrendingUp size={18} style={{ color: '#8b5cf6' }} />
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>TOTAL REPORTS</span>
                      </div>
                      <div style={{ color: '#e2e8f0', fontSize: '1.5rem', fontWeight: 700 }}>
                        {result.reportCount}
                      </div>
                    </div>

                    <div style={{
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(100, 200, 255, 0.2)',
                      borderRadius: '0.75rem',
                      padding: '1.25rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.75rem'
                      }}>
                        <Clock size={18} style={{ color: '#64c8ff' }} />
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>LAST REPORTED</span>
                      </div>
                      <div style={{ color: '#e2e8f0', fontSize: '1rem' }}>
                        {result.lastReported}
                      </div>
                    </div>

                    <div style={{
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(100, 200, 255, 0.2)',
                      borderRadius: '0.75rem',
                      padding: '1.25rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.75rem'
                      }}>
                        <User size={18} style={{ color: '#a78bfa' }} />
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>REPORTER</span>
                      </div>
                      <div style={{
                        color: '#e2e8f0',
                        fontSize: '0.95rem',
                        fontFamily: 'monospace'
                      }}>
                        {result.reporter}
                      </div>
                    </div>
                  </>
                )}

                {!result.isThreat && (
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
                    textAlign: 'center'
                  }}>
                    <CheckCircle size={32} style={{ color: '#10b981', marginBottom: '0.75rem' }} />
                    <p style={{ color: '#6ee7b7', margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>
                      No Security Concerns Found
                    </p>
                    <p style={{ color: '#94a3b8', margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
                      This address/URL has not been reported as malicious
                    </p>
                  </div>
                )}
              </div>

              {/* Warning Footer */}
              {result.isThreat && (
                <div style={{
                  marginTop: '2rem',
                  padding: '1.25rem',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  gap: '0.75rem'
                }}>
                  <AlertTriangle size={20} style={{ color: '#ef4444', flexShrink: 0, marginTop: '0.125rem' }} />
                  <div>
                    <p style={{ color: '#fca5a5', margin: '0 0 0.5rem 0', fontWeight: 700, fontSize: '0.95rem' }}>
                      ⚠️ Security Warning
                    </p>
                    <p style={{ color: '#cbd5e1', margin: 0, fontSize: '0.85rem', lineHeight: '1.5' }}>
                      Do not interact with this address or visit this URL. It has been flagged by the community as potentially dangerous.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(20px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}</style>
      </div>
    </div>
  )
}

export default CheckPage