import { useState, useEffect } from "react"
import { Mail, AlertTriangle, Shield, Search, Download, Filter, TrendingUp, Clock, User } from "lucide-react"

// Mock functions - replace with your actual implementations
const validateIdentifier = (id) => {
  return id && (id.startsWith("0x") || id.startsWith("http"));
}

const formatTimestamp = (ts) => {
  return new Date(ts * 1000).toLocaleDateString();
}

const submitReport = async (type, identifier, account) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
}

const getReports = async () => {
  return [];
}

const removeReport = async (identifier, account) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
}

function ReportPage({ account = "0x1234...5678" }) {
  const [threatType, setThreatType] = useState("Phishing")
  const [identifier, setIdentifier] = useState("")
  const [email, setEmail] = useState("")
  const [description, setDescription] = useState("")
  const [reports, setReports] = useState([])
  const [removedReports, setRemovedReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("All")
  const [activeTab, setActiveTab] = useState("active")

  useEffect(() => {
    loadReports()
  }, [])

  const loadReports = async () => {
    try {
      const allReports = await getReports()
      const active = allReports.filter((r) => r.isActive)
      const removed = allReports.filter((r) => !r.isActive)
      setReports(active)
      setRemovedReports(removed)
    } catch (err) {
      console.error("Error loading reports:", err)
    }
  }

  const handleSubmitReport = async () => {
    setError("")
    setSuccess("")

    if (!account) {
      setError("Please connect your wallet first")
      return
    }

    if (!identifier.trim()) {
      setError("Please enter an address or URL")
      return
    }

    if (!validateIdentifier(identifier)) {
      setError("Invalid address or URL format")
      return
    }

    if (email && !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("Invalid email format")
      return
    }

    setLoading(true)
    try {
      await submitReport(threatType, identifier, account)
      setSuccess("Report submitted successfully! Email notification sent.")
      setIdentifier("")
      setEmail("")
      setDescription("")
      setThreatType("Phishing")
      setTimeout(() => {
        loadReports()
        setSuccess("")
      }, 2000)
    } catch (err) {
      setError(err.message || "Error submitting report")
    } finally {
      setLoading(false)
    }
  }

  const handleUnban = async (identifier) => {
    if (!account) {
      setError("Please connect your wallet first")
      return
    }

    setLoading(true)
    try {
      await removeReport(identifier, account)
      setSuccess("Report removed successfully!")
      setTimeout(() => {
        loadReports()
        setSuccess("")
      }, 2000)
    } catch (err) {
      setError(err.message || "Error removing report")
    } finally {
      setLoading(false)
    }
  }

  const filteredReports = (activeTab === "active" ? reports : removedReports).filter(report => {
    const matchesSearch = report.identifier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reporter?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === "All" || report.threatType === filterType
    return matchesSearch && matchesFilter
  })

  const stats = {
    total: reports.length,
    phishing: reports.filter(r => r.threatType === "Phishing").length,
    scam: reports.filter(r => r.threatType === "Scam Wallet").length,
    malicious: reports.filter(r => r.threatType === "Malicious Contract").length
  }

  const exportReports = () => {
    const data = filteredReports.map(r => ({
      Type: r.threatType,
      Identifier: r.identifier,
      Reporter: r.reporter,
      Date: formatTimestamp(r.timestamp)
    }))
    const csv = [
      Object.keys(data[0]).join(','),
      ...data.map(row => Object.values(row).join(','))
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'threat-reports.csv'
    a.click()
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f172a 100%)',
      padding: '2rem 1rem'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Shield size={48} style={{ color: '#64c8ff' }} />
            <h1 style={{
              fontSize: '3rem',
              margin: 0,
              background: 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 800
            }}>
              Threat Intelligence Hub
            </h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '1.2rem', margin: 0 }}>
            Community-driven security for the decentralized web
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {[
            { label: 'Total Reports', value: stats.total, icon: AlertTriangle, color: '#64c8ff' },
            { label: 'Phishing', value: stats.phishing, icon: Mail, color: '#f59e0b' },
            { label: 'Scam Wallets', value: stats.scam, icon: Shield, color: '#ef4444' },
            { label: 'Malicious Contracts', value: stats.malicious, icon: TrendingUp, color: '#8b5cf6' }
          ].map((stat, idx) => (
            <div key={idx} style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(100, 200, 255, 0.2)',
              borderRadius: '1rem',
              padding: '1.5rem',
              backdropFilter: 'blur(10px)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: -20,
                right: -20,
                width: 100,
                height: 100,
                background: `radial-gradient(circle, ${stat.color}33 0%, transparent 70%)`,
                pointerEvents: 'none'
              }} />
              <stat.icon size={24} style={{ color: stat.color, marginBottom: '0.5rem' }} />
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '0.25rem' }}>
                {stat.value}
              </div>
              <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Report Form */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(100, 200, 255, 0.2)',
          borderRadius: '1.5rem',
          padding: '2.5rem',
          marginBottom: '2rem',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
        }}>
          <h2 style={{ color: '#e2e8f0', marginBottom: '1.5rem', fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={28} style={{ color: '#64c8ff' }} />
            Submit New Threat Report
          </h2>

          {!account && (
            <div style={{
              background: 'rgba(251, 191, 36, 0.1)',
              border: '1px solid rgba(251, 191, 36, 0.3)',
              color: '#fbbf24',
              padding: '1rem',
              borderRadius: '0.75rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <AlertTriangle size={20} />
              <span>Connect your wallet to submit reports</span>
            </div>
          )}

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div>
                <label style={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
                  Threat Type *
                </label>
                <select
                  value={threatType}
                  onChange={(e) => setThreatType(e.target.value)}
                  disabled={loading || !account}
                  style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(100, 200, 255, 0.3)',
                    color: '#e2e8f0',
                    padding: '0.875rem 1rem',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Phishing">🎣 Phishing</option>
                  <option value="Scam Wallet">💰 Scam Wallet</option>
                  <option value="Malicious Contract">⚠️ Malicious Contract</option>
                </select>
              </div>

              
            </div>

            <div>
              <label style={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
                Address or URL *
              </label>
              <input
                type="text"
                placeholder="0x1234...abcd or https://malicious-site.com"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                disabled={loading || !account}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(100, 200, 255, 0.3)',
                  color: '#e2e8f0',
                  padding: '0.875rem 1rem',
                  borderRadius: '0.75rem',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div>
              <label style={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>
                Description (Optional)
              </label>
              <textarea
                placeholder="Provide additional details about the threat..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={loading || !account}
                rows={4}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(100, 200, 255, 0.3)',
                  color: '#e2e8f0',
                  padding: '0.875rem 1rem',
                  borderRadius: '0.75rem',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
            </div>

            <button
              onClick={handleSubmitReport}
              disabled={loading || !account}
              style={{
                padding: '1rem 2rem',
                background: loading ? '#4a5568' : 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)',
                color: '#0a0e27',
                border: 'none',
                borderRadius: '0.75rem',
                fontWeight: 700,
                fontSize: '1.1rem',
                cursor: loading || !account ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading ? 'none' : '0 10px 30px rgba(100, 200, 255, 0.3)',
                transform: 'translateY(0)',
                opacity: loading || !account ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!loading && account) {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 15px 40px rgba(100, 200, 255, 0.4)'
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 10px 30px rgba(100, 200, 255, 0.3)'
              }}
            >
              {loading ? "⏳ Submitting..." : "🚀 Submit Report"}
            </button>
          </div>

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

          {success && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              color: '#6ee7b7',
              padding: '1rem',
              borderRadius: '0.75rem',
              marginTop: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <Shield size={20} />
              {success}
            </div>
          )}
        </div>

        {/* Reports Section */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(100, 200, 255, 0.2)',
          borderRadius: '1.5rem',
          padding: '2.5rem',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
        }}>
          {/* Tabs and Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['active', 'removed'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: activeTab === tab ? 'linear-gradient(135deg, #64c8ff 0%, #a78bfa 100%)' : 'rgba(100, 200, 255, 0.1)',
                    color: activeTab === tab ? '#0a0e27' : '#64c8ff',
                    border: 'none',
                    borderRadius: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {tab === 'active' ? '🔴 Active Reports' : '✅ Removed Reports'}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64c8ff' }} />
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(100, 200, 255, 0.3)',
                    color: '#e2e8f0',
                    padding: '0.75rem 1rem 0.75rem 3rem',
                    borderRadius: '0.75rem',
                    fontSize: '0.95rem',
                    width: '250px'
                  }}
                />
              </div>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(100, 200, 255, 0.3)',
                  color: '#e2e8f0',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  fontSize: '0.95rem',
                  cursor: 'pointer'
                }}
              >
                <option value="All">All Types</option>
                <option value="Phishing">Phishing</option>
                <option value="Scam Wallet">Scam Wallet</option>
                <option value="Malicious Contract">Malicious Contract</option>
              </select>

              {filteredReports.length > 0 && (
                <button
                  onClick={exportReports}
                  style={{
                    padding: '0.75rem 1.25rem',
                    background: 'rgba(167, 139, 250, 0.2)',
                    border: '1px solid rgba(167, 139, 250, 0.3)',
                    color: '#a78bfa',
                    borderRadius: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(167, 139, 250, 0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(167, 139, 250, 0.2)'
                  }}
                >
                  <Download size={18} />
                  Export
                </button>
              )}
            </div>
          </div>

          {/* Reports List */}
          {filteredReports.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#64748b' }}>
              <Shield size={64} style={{ marginBottom: '1rem', opacity: 0.3 }} />
              <p style={{ fontSize: '1.2rem', margin: 0 }}>No reports found</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredReports.map((report, idx) => (
                <div key={idx} style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(100, 200, 255, 0.2)',
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  transition: 'all 0.3s ease',
                  opacity: activeTab === 'removed' ? 0.7 : 1
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(100, 200, 255, 0.05)'
                  e.currentTarget.style.borderColor = 'rgba(100, 200, 255, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(15, 23, 42, 0.6)'
                  e.currentTarget.style.borderColor = 'rgba(100, 200, 255, 0.2)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '250px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <span style={{
                          padding: '0.375rem 0.875rem',
                          background: report.threatType === 'Phishing' ? 'rgba(251, 191, 36, 0.2)' : 
                                     report.threatType === 'Scam Wallet' ? 'rgba(239, 68, 68, 0.2)' : 
                                     'rgba(139, 92, 246, 0.2)',
                          color: report.threatType === 'Phishing' ? '#fbbf24' : 
                                report.threatType === 'Scam Wallet' ? '#ef4444' : 
                                '#8b5cf6',
                          borderRadius: '0.5rem',
                          fontSize: '0.85rem',
                          fontWeight: 700
                        }}>
                          {report.threatType}
                        </span>
                        {activeTab === 'removed' && (
                          <span style={{
                            padding: '0.375rem 0.875rem',
                            background: 'rgba(16, 185, 129, 0.2)',
                            color: '#10b981',
                            borderRadius: '0.5rem',
                            fontSize: '0.85rem',
                            fontWeight: 700
                          }}>
                            Removed
                          </span>
                        )}
                      </div>
                      <div style={{ color: '#e2e8f0', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem', wordBreak: 'break-all' }}>
                        {report.identifier}
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', color: '#94a3b8' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <User size={16} />
                          <span>{report.reporter}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Clock size={16} />
                          <span>{formatTimestamp(report.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleUnban(report.identifier)}
                      disabled={loading}
                      style={{
                        padding: '0.75rem 1.5rem',
                        background: activeTab === 'active' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(100, 200, 255, 0.2)',
                        border: `1px solid ${activeTab === 'active' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(100, 200, 255, 0.3)'}`,
                        color: activeTab === 'active' ? '#ef4444' : '#64c8ff',
                        borderRadius: '0.75rem',
                        fontWeight: 600,
                        cursor: loading ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s ease',
                        opacity: loading ? 0.6 : 1
                      }}
                    >
                      {activeTab === 'active' ? '🚫 Unban' : '🔄 Re-report'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ReportPage