import { CheckCircle2, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { AreaTrafficData, FeedbackEntry } from '../data/hyderabadData';

interface FeedbackFooterSectionProps {
  areas: AreaTrafficData[];
  feedbackList: FeedbackEntry[];
  onSubmitFeedback: (entry: Omit<FeedbackEntry, 'id' | 'submittedAt'>) => void;
}

const CATEGORIES = [
  'Traffic Issue',
  'Road Safety',
  'Public Transport',
  'Environment & AQI',
  'General Suggestion',
];

export function FeedbackFooterSection({
  areas,
  feedbackList,
  onSubmitFeedback,
}: FeedbackFooterSectionProps) {
  const [name, setName] = useState('');
  const [area, setArea] = useState(areas[0]?.name ?? 'Hitech City');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedMessage.length < 8) {
      setError('Please enter your name and a helpful suggestion (at least 8 characters).');
      setSuccess(false);
      return;
    }

    onSubmitFeedback({
      name: trimmedName,
      area,
      category,
      message: trimmedMessage,
    });

    setName('');
    setMessage('');
    setError('');
    setSuccess(true);
  };

  return (
    <>
      {/* Section 9: Feedback Form */}
      <section id="feedback" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="rounded-xl border border-slate-700/45 bg-[#0C1A30] p-6 sm:p-8 lg:col-span-7">
            <p className="text-sm font-medium text-cyan-300">Citizen & Student Voices</p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
              Share Your Mobility Suggestion
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Have an idea to make roads safer near your school, bus stop, or neighborhood in Hyderabad? Share it below. (Submissions are saved locally in your browser for this demo project.)
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fb-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="h-11 w-full rounded-lg border border-slate-700/80 bg-[#06101F] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
                <div>
                  <label htmlFor="fb-area" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Hyderabad Area
                  </label>
                  <select
                    id="fb-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-700/80 bg-[#06101F] px-3.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  >
                    {areas.map((a) => (
                      <option key={a.id} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                    <option value="Other Area">Other Hyderabad Area</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="fb-category" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Topic
                </label>
                <select
                  id="fb-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-700/80 bg-[#06101F] px-3.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="fb-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Your Suggestion
                </label>
                <textarea
                  id="fb-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share ideas about zebra crossings, traffic signals, bus timing, or cycling lanes..."
                  className="w-full rounded-lg border border-slate-700/80 bg-[#06101F] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-400">
                  {error}
                </p>
              )}

              {success && (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Thank you! Your suggestion has been added to the community list.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-cyan-400 px-6 text-sm font-semibold text-[#06101F] transition-colors hover:bg-cyan-300 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Suggestion</span>
              </button>
            </form>
          </div>

          {/* Recent Suggestions Column */}
          <aside className="flex flex-col rounded-xl border border-slate-700/45 bg-[#0C1A30] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 text-orange-300">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">
                Recent Suggestions
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Saved locally in your browser · {feedbackList.length} {feedbackList.length === 1 ? 'note' : 'notes'}
            </p>

            <ul className="mt-5 flex-1 space-y-4">
              {feedbackList.slice(0, 5).map((item) => (
                <li
                  key={item.id}
                  className="border-b border-slate-700/40 pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-300">{item.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.message}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Section 10: Footer */}
      <footer className="border-t border-slate-800 bg-[#040B16] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* About */}
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                About the Project
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Hyderabad Traffic and Mobility Dashboard is an educational smart-city web project built to help students and citizens explore traffic patterns, road safety habits, public transport, and clean air awareness across Hyderabad, Telangana.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Contact
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>Hyderabad, Telangana, India</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <a
                    href="mailto:studentproject@hyderabadmobility.example"
                    className="transition-colors hover:text-cyan-300"
                  >
                    studentproject@hyderabadmobility.example
                  </a>
                </li>
              </ul>
              <nav aria-label="Footer navigation" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
                <a href="#overview" className="hover:text-cyan-300">Overview</a>
                <a href="#traffic" className="hover:text-cyan-300">Map</a>
                <a href="#transit" className="hover:text-cyan-300">Transit</a>
                <a href="#safety" className="hover:text-cyan-300">Safety</a>
                <a href="#analytics" className="hover:text-cyan-300">Analytics</a>
              </nav>
            </div>

            {/* Disclaimer */}
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Disclaimer
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                All traffic counts, speeds, congestion percentages, AQI figures, and chart metrics on this website are simulated <strong className="font-medium text-slate-200">demonstration data</strong> for educational display only. They do not represent actual live traffic or government data feeds.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p className="font-medium text-cyan-300">
              Created as a student project by a Class 8 student.
            </p>
            <p>
              Hyderabad Traffic and Mobility Dashboard · Educational Smart-City Showcase
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
