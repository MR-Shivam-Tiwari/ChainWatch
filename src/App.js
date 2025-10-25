"use client"

import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import CheckPage from "./pages/CheckPage"
import ReportPage from "./pages/ReportPage"
import "./App.css"

function App() {
  const [account, setAccount] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  useEffect(() => {
    checkIfWalletIsConnected()
  }, [])

  const checkIfWalletIsConnected = async () => {
    try {
      const { ethereum } = window
      if (!ethereum) {
        console.log("Make sure you have MetaMask installed!")
        return
      }

      const accounts = await ethereum.request({ method: "eth_accounts" })
      if (accounts.length > 0) {
        setAccount(accounts[0])
      }
    } catch (error) {
      console.error("Error checking wallet:", error)
    }
  }

  const connectWallet = async () => {
    try {
      setIsConnecting(true)
      const { ethereum } = window
      if (!ethereum) {
        alert("Please install MetaMask!")
        return
      }

      const accounts = await ethereum.request({
        method: "eth_requestAccounts",
      })
      setAccount(accounts[0])
    } catch (error) {
      console.error("Error connecting wallet:", error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
  }

  return (
    <Router>
      <div className="app">
        <Navbar
          account={account}
          onConnect={connectWallet}
          onDisconnect={disconnectWallet}
          isConnecting={isConnecting}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<CheckPage account={account} />} />
            <Route path="/report" element={<ReportPage account={account} />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
