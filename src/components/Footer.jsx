import React from 'react';
import { Facebook, MessageCircle, Phone, MapPin, Mail, Linkedin } from 'lucide-react';
import { CALL_DISPLAY, telLink, waLink } from '../data/contactInfo';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import siteInfo from '../content/siteInfo.json';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    const scrollTo = (e, id) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const isBn = !location.pathname.startsWith('/en') &&
                 location.pathname !== '/blog' &&
                 !location.pathname.startsWith('/blog/');


    const serviceLinks = siteInfo.footerServiceLinks.map(link => {
        let name = link.name;
        if (isBn) {
            if (link.name === 'Criminal Defense') name = 'ফৌজদারি মামলা';
            else if (link.name === 'Divorce & Family Law') name = 'পারিবারিক ও বিবাহবিচ্ছেদ';
            else if (link.name === 'Land & Property Disputes') name = 'ভূমি ও জমিজমা';
            else if (link.name === 'Bail Applications') name = 'জামিনের আবেদন';
            else if (link.name === 'Supreme Court Matters') name = 'সুপ্রীম কোর্ট মামলা';
            else if (link.name === 'Company & Corporate Law') name = 'কোম্পানি ও করপোরেট';
        }
        return { ...link, name };
    });

    const quickLinks = [
        { name: isBn ? 'হোম' : 'Home', path: isBn ? '/' : '/en', id: null },
        { name: isBn ? 'আইনজীবী সম্পর্কে' : 'About Advocate', path: '/advocate-md-shah-alam', id: null },
        { name: isBn ? 'সেবাসমূহ' : 'Services', path: isBn ? '/#services' : '/en#services', id: 'services' },
        { name: isBn ? 'প্রশ্নোত্তর' : 'FAQ', path: isBn ? '/#faq' : '/en#faq', id: 'faq' },
        { name: isBn ? 'ব্লগ' : 'Blog', path: isBn ? '/bn/blog' : '/blog', id: null },
        { name: isBn ? 'উত্তরা আইনজীবী (চেম্বার)' : 'Uttara Lawyer (Chamber)', path: isBn ? '/bn/uttara-lawyer' : '/uttara-lawyer', id: null },
        { name: isBn ? 'গুলশান আইনজীবী' : 'Gulshan Lawyer', path: isBn ? '/bn/gulshan-lawyer' : '/gulshan-lawyer', id: null },
        { name: isBn ? 'বনানী আইনজীবী' : 'Banani Lawyer', path: isBn ? '/bn/banani-lawyer' : '/banani-lawyer', id: null },
        { name: isBn ? 'বসুন্ধরা আবাসিক এলাকা আইনজীবী' : 'Bashundhara R/A Lawyer', path: isBn ? '/bn/bashundhara-ra-lawyer' : '/bashundhara-ra-lawyer', id: null },
        { name: isBn ? 'তুরাগ আইনজীবী' : 'Turag Lawyer', path: isBn ? '/bn/turag-lawyer' : '/turag-lawyer', id: null },
        { name: isBn ? 'দক্ষিণখান আইনজীবী' : 'Dakshinkhan Lawyer', path: isBn ? '/bn/dakshinkhan-lawyer' : '/dakshinkhan-lawyer', id: null },
        { name: isBn ? 'বিমানবন্দর এলাকা আইনজীবী' : 'Airport Area Lawyer', path: isBn ? '/bn/airport-lawyer' : '/airport-lawyer', id: null },
        { name: isBn ? 'মিরপুর আইনজীবী' : 'Mirpur Lawyer', path: isBn ? '/bn/mirpur-lawyer' : '/mirpur-lawyer', id: null },
        { name: isBn ? 'প্রবাসীদের আইনি সহায়তা (NRB)' : 'NRB Legal Help', path: '/nrb-legal-help', id: null },
        { name: isBn ? 'যোগাযোগ' : 'Contact Us', path: isBn ? '/bn/contact' : '/contact', id: null },
        { name: isBn ? 'গুগল রিভিউ দিন' : 'Leave a Review', path: '/review', id: null },
    ];

    const linkClass = "block text-sm transition-colors duration-200 hover:underline decoration-dotted hover:text-white";

    return (
        <footer className="pt-16 pb-28 md:pb-16 transition-colors" style={{ background: 'var(--footer-bg)', borderTop: '2px solid var(--footer-border)', color: 'var(--footer-text-2)' }}>
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h3 className="font-serif font-bold text-2xl mb-1" style={{ color: 'var(--footer-text)', fontFamily: isBn ? 'inherit' : "Georgia, serif" }}>
                            {isBn ? 'এডভোকেট মোঃ শাহ আলম' : 'Adv. Md. Shah Alam'}
                        </h3>
                        <p className="text-sm font-semibold mb-3" style={{ color: 'var(--footer-gold)' }}>
                            {isBn ? 'বাংলাদেশ সুপ্রীম কোর্ট' : 'Supreme Court of Bangladesh'}
                        </p>
                        <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--footer-muted)' }}>
                            {isBn
                                ? 'এডভোকেট মোঃ শাহ আলম — ঢাকা উত্তরা ও সুপ্রীম কোর্টের একজন অভিজ্ঞ আইনজীবী। ১০ বছরেরও বেশি সময় ধরে তিনি ফৌজদারি, পারিবারিক, ভূমি ও করপোরেট আইনে সফলতার সাথে আইনি সেবা দিয়ে আসছেন।'
                                : siteInfo.footerBio}
                        </p>
                        <div className="flex items-start gap-2 text-xs mb-2" style={{ color: 'var(--footer-text-2)' }}>
                            <MapPin size={13} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--footer-gold)' }} />
                            {isBn ? 'বাড়ি ৪৬, রাস্তা ৬/বি, সেক্টর ১২, উত্তরা, ঢাকা-১২৩০' : siteInfo.chamberAddress}
                        </div>
                        <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--footer-text-2)' }}>
                            <Phone size={13} className="flex-shrink-0" style={{ color: 'var(--footer-gold)' }} />
                            {CALL_DISPLAY}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--footer-gold)' }}>
                            {isBn ? 'সহজ লিঙ্ক' : 'Quick Links'}
                        </h4>
                        <nav className="space-y-2">
                            {quickLinks.map((link) => {
                                if (link.id) {
                                    return (
                                        <a
                                            key={link.path}
                                            href={link.path}
                                            onClick={(e) => {
                                                if (location.pathname === '/' || location.pathname === '/en') {
                                                    e.preventDefault();
                                                    const element = document.getElementById(link.id);
                                                    if (element) {
                                                        const offset = 85;
                                                        const pos = element.getBoundingClientRect().top + window.pageYOffset;
                                                        window.scrollTo({ behavior: 'smooth', top: pos - offset });
                                                        window.history.pushState(null, '', `#${link.id}`);
                                                    }
                                                }
                                            }}
                                            className={linkClass}
                                            style={{ color: 'var(--footer-text-2)' }}
                                        >
                                            {link.name}
                                        </a>
                                    );
                                }
                                return (
                                    <Link key={link.path} to={link.path}
                                        className={linkClass} style={{ color: 'var(--footer-text-2)' }}>{link.name}</Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--footer-gold)' }}>
                            {isBn ? 'আইনি সেবাসমূহ' : 'Practice Areas'}
                        </h4>
                        <nav className="space-y-2">
                            {serviceLinks.map((link) => (
                                <Link key={link.path} to={link.path} className={linkClass} style={{ color: 'var(--footer-text-2)' }}>
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--footer-gold)' }}>
                            {isBn ? 'যোগাযোগ করুন' : 'Connect With Us'}
                        </h4>
                        <div className="space-y-2 mb-5">
                            <a href={telLink()} data-cta="footer-call" data-placement="footer" className="flex items-center gap-2 text-sm hover:underline" style={{ color: 'var(--footer-text-2)' }}>
                                <Phone size={14} style={{ color: 'var(--footer-gold)' }} />{CALL_DISPLAY}
                            </a>
                            <a href={`mailto:${siteInfo.email}`} data-cta="footer-email" data-placement="footer" className="flex items-center gap-2 text-sm hover:underline" style={{ color: 'var(--footer-text-2)' }}>
                                <Mail size={14} style={{ color: 'var(--footer-gold)' }} />{siteInfo.email}
                            </a>
                        </div>
                        <div className="flex gap-2.5 mb-5">
                            <a href={waLink()} target="_blank" rel="noopener noreferrer"
                                data-cta="footer-whatsapp"
                                data-placement="footer"
                                aria-label="Chat on WhatsApp"
                                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:border-[#93C5FD]"
                                style={{ background: 'var(--footer-surface)', border: '1px solid var(--footer-divider)', color: 'var(--footer-text-2)' }}>
                                <MessageCircle size={16} />
                            </a>
                            <a href={siteInfo.facebookUrl} target="_blank" rel="noopener noreferrer"
                                aria-label="Follow us on Facebook"
                                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:border-[#93C5FD]"
                                style={{ background: 'var(--footer-surface)', border: '1px solid var(--footer-divider)', color: 'var(--footer-text-2)' }}>
                                <Facebook size={16} />
                            </a>
                            {siteInfo.linkedinUrl && (
                                <a href={siteInfo.linkedinUrl} target="_blank" rel="noopener noreferrer"
                                    aria-label="Connect on LinkedIn"
                                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:border-[#93C5FD]"
                                    style={{ background: 'var(--footer-surface)', border: '1px solid var(--footer-divider)', color: 'var(--footer-text-2)' }}>
                                    <Linkedin size={16} />
                                </a>
                            )}
                        </div>
                        <a href={siteInfo.googleMapsUrl} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-full transition-colors hover:opacity-90 font-semibold"
                            style={{ border: '1px solid var(--footer-border)', color: 'var(--footer-gold)', background: 'var(--footer-surface)' }}>
                            {isBn ? 'গুগল বিজনেস প্রোফাইল' : 'Google Business Profile'}
                        </a>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 flex flex-col items-center justify-center text-center gap-4"
                    style={{ borderTop: '1px solid var(--footer-divider)' }}>
                    <div className="w-full flex flex-col items-center">
                        <p className="text-xs mb-1" style={{ color: 'var(--footer-text-2)' }}>
                            © {currentYear} {siteInfo.advocateName}. All Rights Reserved.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center mt-1">
                            <Link to={isBn ? '/bn/updates' : '/updates'} className="text-xs hover:underline"
                                style={{ color: 'var(--footer-muted)' }}>{isBn ? 'চেম্বার আপডেট' : 'Chamber Updates'}</Link>
                            <span className="text-xs" style={{ color: 'var(--footer-muted)' }}>|</span>
                            <Link to="/privacy-policy" className="text-xs hover:underline"
                                style={{ color: 'var(--footer-muted)' }}>Privacy Policy</Link>
                            <span className="text-xs" style={{ color: 'var(--footer-muted)' }}>|</span>
                            <Link to="/terms-of-service" className="text-xs hover:underline"
                                style={{ color: 'var(--footer-muted)' }}>Terms of Service</Link>
                        </div>
                        <p className="text-xs mt-3 max-w-2xl mx-auto" style={{ color: 'var(--footer-muted)', lineHeight: 1.6 }}>
                            {isBn ? (
                                <><strong>দায়বর্জন:</strong> এই ওয়েবসাইটের তথ্য শুধুমাত্র সাধারণ জ্ঞানের উদ্দেশ্যে প্রদান করা হয়েছে এবং এটি আইনি পরামর্শ নয়। এই সাইট পরিদর্শন বা যোগাযোগ করলে আইনজীবী-মক্কেল সম্পর্ক তৈরি হয় না। আপনার নির্দিষ্ট পরিস্থিতির জন্য একজন যোগ্য আইনজীবীর পরামর্শ নিন।</>
                            ) : (
                                <><strong>Disclaimer:</strong> The information on this website is for general informational purposes only and does not constitute legal advice. Visiting this site or contacting us does not create an attorney-client relationship. Please consult a qualified advocate for advice specific to your situation.</>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
