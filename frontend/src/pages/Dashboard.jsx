import React from 'react'
import HeadTags from '../seo/HeadTags.jsx'
import { generateDraft, getProfile } from '../utils/api.js'

export default function Dashboard(){
  const [profile, setProfile] = React.useState(null)
  const [topic, setTopic] = React.useState('AI content strategy for startups')
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState(null)

  React.useEffect(()=>{ getProfile().then(setProfile) }, [])

  const onGenerate = async () => {
    setLoading(true)
    const data = await generateDraft({ topic, target_word_count: 3000, website_url: '', research: true, generate_social: true })
    setResult(data)
    setLoading(false)
  }

  return (
    <>
      <HeadTags title="Dashboard — SEOScribe" description="Your quotas, recent drafts and tools." canonical="/dashboard" />
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-2xl md:col-span-1">
            <h3 className="font-semibold">Your plan & usage</h3>
            <pre className="text-xs text-white/70 mt-4 whitespace-pre-wrap">{JSON.stringify(profile, null, 2)}</pre>
          </div>
          <div className="glass p-6 rounded-2xl md:col-span-2">
            <h3 className="font-semibold">Generate Draft</h3>
            <input value={topic} onChange={e=>setTopic(e.target.value)} className="mt-4 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10" placeholder="Enter topic..." />
            <button onClick={onGenerate} disabled={loading} className="mt-4 px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 shadow-premium">
              {loading ? 'Generating…' : 'Generate 3,000–6,000 words'}
            </button>
            {result && (
              <div className="mt-6">
                <h4 className="font-semibold">Result</h4>
                <pre className="text-xs text-white/70 mt-2 whitespace-pre-wrap max-h-[420px] overflow-auto">{JSON.stringify(result, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
