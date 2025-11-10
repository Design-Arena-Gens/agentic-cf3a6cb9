'use client'

import { useState } from 'react'

type Lead = {
  name: string
  platform: string
  link: string
  bio: string
  email: string
  message: string
}

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])
  const [niche, setNiche] = useState('digital products')
  const [count, setCount] = useState(5)
  const [error, setError] = useState('')

  const findLeads = async () => {
    setLoading(true)
    setError('')
    setLeads([])

    try {
      const response = await fetch('/api/find-leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ niche, count }),
      })

      if (!response.ok) {
        throw new Error('Failed to find leads')
      }

      const data = await response.json()
      setLeads(data.leads)
    } catch (err) {
      setError('Failed to generate leads. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const exportToCSV = () => {
    const headers = ['Name', 'Platform', 'Link', 'Bio', 'Email', 'Message']
    const rows = leads.map(lead => [
      lead.name,
      lead.platform,
      lead.link,
      lead.bio,
      lead.email,
      lead.message
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-${Date.now()}.csv`
    a.click()
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🧠 Client Finder AI
          </h1>
          <p className="text-lg text-gray-600">
            Discover potential clients in digital products & social media niches using free search methods
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Niche
              </label>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="digital products">Digital Products</option>
                <option value="online courses">Online Courses</option>
                <option value="make money online">Make Money Online</option>
                <option value="social media coaching">Social Media Coaching</option>
                <option value="affiliate marketing">Affiliate Marketing</option>
                <option value="ecommerce">E-commerce</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Leads
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <button
            onClick={findLeads}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Finding Leads...
              </span>
            ) : (
              '🔍 Find Leads'
            )}
          </button>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}
        </div>

        {leads.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Found {leads.length} Leads
              </h2>
              <button
                onClick={exportToCSV}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                📥 Export CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Platform</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Link</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Bio</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-800 border-b font-medium">{lead.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 border-b">{lead.platform}</td>
                      <td className="px-4 py-3 text-sm border-b">
                        <a
                          href={lead.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View Profile
                        </a>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 border-b max-w-xs">{lead.bio}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 border-b">
                        {lead.email ? (
                          <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline">
                            {lead.email}
                          </a>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700 border-b max-w-md">
                        <div className="whitespace-pre-wrap">{lead.message}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            💡 Free Search Methods Used:
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• <code className="bg-white px-2 py-1 rounded">site:instagram.com "digital product coach" email</code></li>
            <li>• <code className="bg-white px-2 py-1 rounded">site:youtube.com "make money online" about</code></li>
            <li>• <code className="bg-white px-2 py-1 rounded">site:whop.com/store "digital"</code></li>
            <li>• <code className="bg-white px-2 py-1 rounded">site:twitter.com "course creator" bio</code></li>
            <li>• <code className="bg-white px-2 py-1 rounded">site:linkedin.com "online business coach"</code></li>
          </ul>
        </div>
      </div>
    </main>
  )
}
