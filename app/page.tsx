'use client';
import { useState } from 'react';

export default function Home() {
  const [markName, setMarkName] = useState('');
  const [markType, setMarkType] = useState('word');
  const [goodsServices, setGoodsServices] = useState('');
  const [jurisdictions, setJurisdictions] = useState('');
  const [priorMarks, setPriorMarks] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markName, markType, goodsServices, jurisdictions, priorMarks }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-orange-400">™️</span> AI Trademark Search Report
          </h1>
          <p className="text-gray-400">Generate trademark clearance analysis with likelihood of confusion scores</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Trademark / Brand Name</label>
            <input type="text" value={markName} onChange={(e) => setMarkName(e.target.value)}
              placeholder="e.g., NovaTech, CloudFlow, Zenith"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Mark Type</label>
            <select value={markType} onChange={(e) => setMarkType(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option value="word">Word Mark (Standard Character)</option>
              <option value="design">Design Mark (Logo / Stylized)</option>
              <option value="sound">Sound Mark</option>
              <option value="combined">Combined Word + Design</option>
              <option value="trade-dress">Trade Dress</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Goods & Services Description</label>
            <textarea value={goodsServices} onChange={(e) => setGoodsServices(e.target.value)}
              placeholder="Describe the goods/services the mark will be used for. Include relevant Nice Classes if known..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Target Jurisdictions</label>
            <input type="text" value={jurisdictions} onChange={(e) => setJurisdictions(e.target.value)}
              placeholder="e.g., United States (USPTO), EUIPO (EU), UKIPO, Canada, Australia"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Prior Marks to Compare (if known)</label>
            <textarea value={priorMarks} onChange={(e) => setPriorMarks(e.target.value)}
              placeholder="List any known similar or conflicting marks: e.g., NovaTech (Class 42), NovaTech Wearable (Class 9)..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            {loading ? 'Generating Clearance Analysis...' : 'Generate Trademark Search Report'}
          </button>
        </form>

        {error && <div className="mt-6 bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300">{error}</div>}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-orange-400">Trademark Clearance Report</h2>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1 rounded">Copy</button>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono text-gray-200">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
