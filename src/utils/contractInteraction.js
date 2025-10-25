// Mock contract interaction functions
// Replace these with actual ethers.js calls when you have the contract ABI and address

const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000" // Replace with actual address
const CONTRACT_ABI = [] // Replace with actual ABI

// Mock data for demonstration
const mockReports = [
  {
    threatType: "Phishing",
    identifier: "0x1234567890123456789012345678901234567890",
    reporter: "0xabcd...ef01",
    timestamp: Math.floor(Date.now() / 1000) - 86400,
    isActive: true,
  },
  {
    threatType: "Scam Wallet",
    identifier: "https://fake-uniswap.com",
    reporter: "0xdef0...1234",
    timestamp: Math.floor(Date.now() / 1000) - 172800,
    isActive: true,
  },
]

export const checkThreatStatus = async (identifier) => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Mock check - in production, query the contract
  const report = mockReports.find((r) => r.identifier === identifier)

  if (report) {
    return {
      isThreat: true,
      identifier: report.identifier,
      threatType: report.threatType,
      reportCount: 1,
      lastReported: formatDate(report.timestamp),
      reporter: report.reporter,
    }
  }

  return {
    isThreat: false,
    identifier: identifier,
  }
}

export const submitReport = async (threatType, identifier, account) => {
  // Simulate transaction
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // In production, call contract method:
  // const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  // const tx = await contract.addReport(getThreatTypeNumber(threatType), identifier);
  // await tx.wait();

  console.log("Report submitted:", { threatType, identifier, account })
}

export const getReports = async () => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  // In production, call contract method:
  // const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  // const reports = await contract.getReports();
  // return reports;

  return mockReports
}

export const removeReport = async (identifier, account) => {
  // Simulate transaction
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // In production, call contract method:
  // const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  // const tx = await contract.removeReport(identifier);
  // await tx.wait();

  console.log("Report removed:", { identifier, account })
}

const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
