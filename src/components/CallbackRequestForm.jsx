import React, { useState } from 'react';
import { PhoneCall, CheckCircle2, MessageCircle } from 'lucide-react';
import { pushGaEvent, resolveArea } from '../lib/cta-tracking';
import { waLink } from '../data/contactInfo';

const AREAS_EN = [
  { value: 'uttara_sector12', label: 'Uttara (Sectors 1–17)' },
  { value: 'gulshan', label: 'Gulshan' },
  { value: 'banani', label: 'Banani' },
  { value: 'bashundhara_ra', label: 'Bashundhara R/A' },
  { value: 'turag', label: 'Turag' },
  { value: 'dakshinkhan', label: 'Dakshinkhan' },
  { value: 'airport', label: 'Airport (Bimanbandar)' },
  { value: 'mirpur', label: 'Mirpur' },
  { value: 'dhaka_other', label: 'Other Dhaka Area' },
  { value: 'nrb_abroad', label: 'NRB / Living Abroad' },
];

const AREAS_BN = [
  { value: 'uttara_sector12', label: 'উত্তরা (সেক্টর ১–১৭)' },
  { value: 'gulshan', label: 'গুলশান' },
  { value: 'banani', label: 'বনানী' },
  { value: 'bashundhara_ra', label: 'বসুন্ধরা আবাসিক এলাকা' },
  { value: 'turag', label: 'তুরাগ' },
  { value: 'dakshinkhan', label: 'দক্ষিণখান' },
  { value: 'airport', label: 'বিমানবন্দর (এয়ারপোর্ট)' },
  { value: 'mirpur', label: 'মিরপুর' },
  { value: 'dhaka_other', label: 'ঢাকার অন্যান্য এলাকা' },
  { value: 'nrb_abroad', label: 'প্রবাসী (NRB / বিদেশে অবস্থানরত)' },
];

const SUBJECTS_EN = [
  { value: 'criminal_bail', label: 'Bail / Anticipatory Bail / Criminal FIR' },
  { value: 'land_property', label: 'Land Registration, Mutation & Title Vetting' },
  { value: 'family_divorce', label: 'Divorce Notice, Family Law & Child Custody' },
  { value: 'cheque_138', label: 'Section 138 Cheque Dishonour / Money Suit' },
  { value: 'nrb_poa_pcc', label: 'NRB Power of Attorney / Police Clearance / Attestation' },
  { value: 'supreme_court_writ', label: 'Supreme Court Writ / Appeal' },
  { value: 'corporate_tax', label: 'Company, Corporate & Tax Advisory' },
];

const SUBJECTS_BN = [
  { value: 'criminal_bail', label: 'জামিন / আগাম জামিন / ফৌজদারি মামলা (FIR)' },
  { value: 'land_property', label: 'জমি রেজিস্ট্রেশন, নামজারি ও দলিল যাচাই' },
  { value: 'family_divorce', label: 'তালাক নোটিস, পারিবারিক আইন ও সন্তান হেফাজত' },
  { value: 'cheque_138', label: '১৩৮ ধারা চেক ডিজঅনার / মানি স্যুট' },
  { value: 'nrb_poa_pcc', label: 'প্রবাসী পাওয়ার অব অ্যাটর্নি / পুলিশ ক্লিয়ারেন্স / সত্যায়ন' },
  { value: 'supreme_court_writ', label: 'সুপ্রিম কোর্ট রিট / আপিল' },
  { value: 'corporate_tax', label: 'কোম্পানি, কর্পোরেট ও আয়কর-ভ্যাট পরামর্শ' },
];

const URGENCY_EN = [
  { value: 'Under BDT 10,000', label: 'Under BDT 10,000' },
  { value: 'BDT 10,000–50,000', label: 'BDT 10,000–50,000' },
  { value: 'BDT 50,000–200,000', label: 'BDT 50,000–200,000' },
  { value: 'BDT 200,000+', label: 'BDT 200,000+' },
  { value: 'Urgent (hearing within 30 days)', label: 'Urgent — hearing within 30 days' },
];

const URGENCY_BN = [
  { value: '৳১০,০০০-এর কম', label: '৳১০,০০০-এর কম' },
  { value: '৳১০,০০০–৳৫০,০০০', label: '৳১০,০০০–৳৫০,০০০' },
  { value: '৳৫০,০০০–৳২,০০,০০০', label: '৳৫০,০০০–৳২,০০,০০০' },
  { value: '৳২,০০,০০০+', label: '৳২,০০,০০০+' },
  { value: 'জরুরি (৩০ দিনের মধ্যে শুনানি)', label: 'জরুরি — ৩০ দিনের মধ্যে শুনানি' },
];

/**
 * CallbackRequestForm — CLS-safe lead capture form for local & service pages.
 * Pushes GA4 `local_consult_request` and transitions to a static confirmation state.
 */
export default function CallbackRequestForm({ isBn = false, defaultArea = '', defaultSubject = 'criminal_bail' }) {
  const initialArea = defaultArea || (typeof window !== 'undefined' ? resolveArea(null, window.location.pathname) : 'uttara_sector12');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(initialArea === 'other' ? 'uttara_sector12' : initialArea);
  const [subject, setSubject] = useState(defaultSubject);
  const [submitted, setSubmitted] = useState(false);
  const [urgency, setUrgency] = useState(isBn ? URGENCY_BN[1].value : URGENCY_EN[1].value);
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

  const areas = isBn ? AREAS_BN : AREAS_EN;
  const subjects = isBn ? SUBJECTS_BN : SUBJECTS_EN;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const pagePath = typeof window !== 'undefined' ? window.location.pathname : '/';
    pushGaEvent('local_consult_request', {
      area,
      service: subject,
      source: 'callback_form',
      page_path: pagePath,
      urgency: urgency,
      has_phone: true,
    });
    // There is no backend for this form: WhatsApp is the ONLY channel that reaches the
    // chamber, so send the lead there automatically instead of relying on a second click
    // that most visitors never make.
    try {
      const url = waLink(waText);
      const w = window.open(url, '_blank');
      if (w) { try { w.opener = null; } catch (err) { /* ignore */ } }
      else { window.location.href = url; }
    } catch (err) {
      // popup blocked - the confirmation state still offers the WhatsApp button
    }
    setSubmitted(true);
  };

  const waText = isBn
    ? `আসসালামু আলাইকুম, আমি ${name || 'একজন মক্কেল'} (ফোন: ${phone || ''}, এলাকা: ${area})। বিষয়: ${subject}। আনুমানিক মামলার মূল্য: ${urgency}। পেজ: ${pageUrl} — কলব্যাক অনুরোধ করছি।`
    : `Hello, I am ${name || 'a client'} (Phone: ${phone || ''}, Area: ${area}). Subject: ${subject}. Estimated case value: ${urgency}. Page: ${pageUrl} — requesting a legal callback.`;

  return (
    <section
      className="rounded-xl p-6 sm:p-8 border"
      style={{
        background: 'var(--card-bg)',
        borderColor: 'var(--card-border)',
        minHeight: '340px',
      }}
      data-callback-form="true"
      aria-label={isBn ? 'কলব্যাক অনুরোধ ফর্ম' : 'Request a Callback Form'}
    >
      {submitted ? (
        <div className="flex flex-col items-start justify-center space-y-4 py-4" data-callback-confirmed="true">
          <div className="inline-flex items-center gap-2 text-emerald-500 font-bold text-lg">
            <CheckCircle2 size={22} aria-hidden="true" />
            <span>
              {isBn ? 'আপনার কলব্যাক অনুরোধ গ্রহণ করা হয়েছে' : 'Your Callback Request Has Been Received'}
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isBn
              ? `ধন্যবাদ, ${name}। আপনার অনুরোধটি হোয়াটসঅ্যাপে পাঠানো হয়েছে — উত্তরা সেক্টর ১২ চেম্বার থেকে আমাদের আইনি সহায়ক দ্রুত ${phone} নম্বরে যোগাযোগ করবেন (রবি–বৃহস্পতি ৮টা–১০টা, শুক্র–শনি ১০টা–১০টা)। হোয়াটসঅ্যাপ না খুললে নিচের বাটনে চাপুন।`
              : `Thank you, ${name}. Your request has been sent on WhatsApp — our Uttara Sector 12 chamber desk will call you at ${phone} during chamber hours (Sun–Thu 08:00–22:00, Fri–Sat 10:00–22:00). If WhatsApp did not open, tap the button below.`}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="callback_confirm_whatsapp"
              data-placement="callback-form"
              data-area={area}
              data-service={subject}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{isBn ? 'হোয়াটসঅ্যাপে তাৎক্ষণিক পাঠান' : 'Send Immediately on WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors"
              style={{ borderColor: 'var(--card-border)', color: 'var(--text)' }}
            >
              {isBn ? 'আরেকটি অনুরোধ পাঠান' : 'Submit Another Request'}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <PhoneCall size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isBn ? 'ফ্রি প্রাথমিক কলব্যাক অনুরোধ করুন' : 'Request a Free Legal Callback'}
            </h2>
          </div>
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            {isBn
              ? 'আপনার নাম, ফোন নম্বর ও আইনি বিষয় জানান — উত্তরা সেক্টর ১২ চেম্বার থেকে প্রাথমিক প্রক্রিয়াগত পরামর্শের জন্য কল করা হবে।'
              : 'Leave your name, phone number, and legal matter — our Uttara Sector 12 chamber will call you back for an initial procedural consultation.'}
          </p>

          <form onSubmit={handleSubmit} data-area={area} data-service={subject} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`cb-name-${defaultArea || 'svc'}`} className="block text-xs font-semibold mb-1.5">
                {isBn ? 'আপনার নাম *' : 'Full Name *'}
              </label>
              <input
                id={`cb-name-${defaultArea || 'svc'}`}
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isBn ? 'যেমন: মো. কামরুল ইসলাম' : 'e.g. Md. Kamrul Islam'}
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text)' }}
              />
            </div>

            <div>
              <label htmlFor={`cb-phone-${defaultArea || 'svc'}`} className="block text-xs font-semibold mb-1.5">
                {isBn ? 'ফোন / হোয়াটসঅ্যাপ নম্বর *' : 'Phone / WhatsApp Number *'}
              </label>
              <input
                id={`cb-phone-${defaultArea || 'svc'}`}
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1XXX-XXXXXX"
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text)' }}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`cb-urgency-${defaultArea || 'svc'}`} className="block text-xs font-semibold mb-1.5">
                {isBn ? 'আনুমানিক মামলার মূল্য / জরুরি অবস্থা' : 'Estimated case value / urgency'}
              </label>
              <select
                id={`cb-urgency-${defaultArea || 'svc'}`}
                name="urgency"
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text)' }}
              >
                {(isBn ? URGENCY_BN : URGENCY_EN).map((u) => (
                  <option key={u.value} value={u.value}>{u.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`cb-area-${defaultArea || 'svc'}`} className="block text-xs font-semibold mb-1.5">
                {isBn ? 'এলাকা নির্বাচন করুন' : 'Your Area / Location'}
              </label>
              <select
                id={`cb-area-${defaultArea || 'svc'}`}
                name="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text)' }}
              >
                {areas.map((a) => (
                  <option key={a.value} value={a.value}>{a.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`cb-subject-${defaultArea || 'svc'}`} className="block text-xs font-semibold mb-1.5">
                {isBn ? 'আইনি বিষয়' : 'Legal Matter / Subject'}
              </label>
              <select
                id={`cb-subject-${defaultArea || 'svc'}`}
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--card-border)', color: 'var(--text)' }}
              >
                {subjects.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                data-cta="callback_form_submit"
                data-placement="callback-form"
                data-area={area}
                data-service={subject}
                className="px-6 py-2.5 rounded-lg font-bold text-sm transition-opacity hover:opacity-90 cursor-pointer"
                style={{ background: '#C9A227', color: '#0B1220' }}
              >
                {isBn ? 'কলব্যাক অনুরোধ পাঠান' : 'Request Callback'}
              </button>
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {isBn ? 'প্রথম পরামর্শ ফ্রি · ১০০% গোপনীয়' : 'First consultation free · 100% confidential'}
              </span>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
