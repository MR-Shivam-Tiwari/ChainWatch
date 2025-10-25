export const shortenAddress = (address) => {
  if (!address) return ""
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
}

export const formatTimestamp = (timestamp) => {
  if (!timestamp) return "N/A"
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const validateIdentifier = (identifier) => {
  // Check if it's a valid Ethereum address
  const addressRegex = /^0x[a-fA-F0-9]{40}$/
  if (addressRegex.test(identifier)) {
    return true
  }

  // Check if it's a valid URL
  try {
    new URL(identifier)
    return true
  } catch {
    return false
  }
}

export const getThreatTypeNumber = (threatType) => {
  const types = {
    Phishing: 0,
    "Scam Wallet": 1,
    "Malicious Contract": 2,
  }
  return types[threatType] || 0
}

export const getThreatTypeName = (typeNumber) => {
  const types = ["Phishing", "Scam Wallet", "Malicious Contract"]
  return types[typeNumber] || "Unknown"
}
