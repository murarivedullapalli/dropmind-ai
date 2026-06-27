/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, MessageSquare, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS, BLOG_POSTS } from '../data';

export default function AdditionalPages() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activeSegment, setActiveSegment] = useState<'faq' | 'blog' | 'contact'>('faq');

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    storeUrl: '',
    message: ''
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(prev => (prev === idx ? null : idx));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setContactForm({ name: '', email: '', storeUrl: '', message: '' });
    setTimeout(() => setContactSuccess(false), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <HelpCircle className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
          Resources & Support
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Browse specialized guidebooks, consult our FAQs, or submit an integration request directly to our developers.
        </p>
      </div>

      {/* Subtabs selectors */}
      <div className="flex border-b border-slate-800 gap-6">
        {(['faq', 'blog', 'contact'] as const).map(segment => (
          <button
            key={segment}
            onClick={() => setActiveSegment(segment)}
            className={`pb-3 font-sans text-xs font-semibold uppercase tracking-wider relative cursor-pointer transition-colors ${
              activeSegment === segment ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            {segment === 'faq' ? 'Frequently Asked Questions' : segment === 'blog' ? 'Dropshipping Guidebooks' : 'Support Ticket'}
            {activeSegment === segment && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
            )}
          </button>
        ))}
      </div>

      {/* Segment contents */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-6 min-h-[350px]">
        {/* FAQs */}
        {activeSegment === 'faq' && (
          <div className="space-y-4 max-w-3xl mx-auto">
            {FAQ_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/40 border border-slate-850 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 text-left flex justify-between items-center text-sm font-sans font-bold text-white cursor-pointer hover:bg-slate-950 transition-colors"
                >
                  <span>{item.q}</span>
                  {openFaqIdx === idx ? <ChevronUp className="w-4 h-4 text-indigo-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {openFaqIdx === idx && (
                  <div className="p-4 pt-0 border-t border-slate-900 text-xs text-slate-400 leading-relaxed font-sans">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Blogs */}
        {activeSegment === 'blog' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {BLOG_POSTS.map(post => (
              <div key={post.id} className="bg-slate-950/40 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between p-5 space-y-4">
                <div className="space-y-2">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950 border border-indigo-900 px-2 py-0.5 rounded-full w-max block">
                    AI Sourcing
                  </span>
                  <h3 className="text-base font-sans font-bold text-white hover:text-indigo-400 transition-colors cursor-pointer mt-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 border-t border-slate-900/60 pt-3">
                  <span>Written by: {post.author}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contacts Form */}
        {activeSegment === 'contact' && (
          <div className="max-w-xl mx-auto space-y-6">
            <h3 className="text-sm font-sans font-bold text-slate-200 text-center">Submit a developer ticket</h3>

            {contactSuccess ? (
              <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-8 text-center text-emerald-400 space-y-3">
                <CheckCircle2 className="w-12 h-12 mx-auto" />
                <h4 className="font-sans font-bold text-white text-base">Ticket Submitted Successfully</h4>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Thank you! Our platform developers will review your store parameters and follow up at your provided email within 12 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Merchant Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jane Doe"
                      value={contactForm.name}
                      onChange={e => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jane@store.com"
                      value={contactForm.email}
                      onChange={e => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Integrated Store URL (Optional)</label>
                  <input
                    type="url"
                    placeholder="e.g. https://mystore.myshopify.com"
                    value={contactForm.storeUrl}
                    onChange={e => setContactForm(prev => ({ ...prev, storeUrl: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Detailed Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your inquiry or requested custom integration..."
                    value={contactForm.message}
                    onChange={e => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-semibold py-3 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 transition-colors shadow"
                >
                  <Send className="w-4 h-4" />
                  Submit Support Ticket
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
