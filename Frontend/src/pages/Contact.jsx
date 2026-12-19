import { useState } from 'react';
import { Link } from 'react-router-dom';
import SplitText from '../components/SplitText.jsx';
import Process from '../components/Process.jsx';
import { Aurora } from '../components/PageBits.jsx';
import { BtnArrow } from '../components/Icons.jsx';
import { contact, company } from '../data/content.js';
import { contactPage } from '../data/pages.js';
import useMeta from '../hooks/useMeta.js';

const empty = { name: '', company: '', email: '', phone: '', service: '', goals: '', website: '' };

const InfoIcon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

export default function Contact() {
  useMeta('Contact', 'Contact Raiseup Digital Solutions in Hyderabad. Share your requirements for media, marketing, strategy, demand generation, brand, recruitment or India operations support.');
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid work email';
    if (!form.service) e.service = 'Please choose a service';
    if (!form.goals.trim()) e.goals = 'Please tell us a little about your requirements';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setSendError('');
    if (Object.keys(e).length || sending) return;
    setSending(true);
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) throw new Error(data.error || 'send failed');
      setSent(true);
    } catch {
      setSendError(`Sorry, we could not send your message. Please try again or email us at ${contact.email}.`);
    } finally {
      setSending(false);
    }
  };

  const Field = ({ k, label, req, type = 'text', full, children }) => (
    <div className={`field ${full ? 'full' : ''} ${errors[k] ? 'err' : ''}`}>
      <label htmlFor={k}>{label} {req && <em>*</em>}</label>
      {children || <input id={k} type={type} value={form[k]} onChange={set(k)} autoComplete="on" />}
      {errors[k] && <small>{errors[k]}</small>}
    </div>
  );

  return (
    <>
      <section className="chero">
        <Aurora />
        <div className="wrap">
          <span className="eyebrow rv" style={{ justifyContent: 'center' }}><i></i>Contact</span>
          <SplitText as="h1" spark text="Discuss your requirements with our team." />
          <p className="hero-sub rv rv-d2">Planning a campaign, a new market, a senior hire or operations in India? Share a few details and the right person from our team will get in touch.</p>
        </div>
      </section>

      <section className="contact-sec">
        <div className="wrap contact-grid">
          <div className="form-card rv">
            {sent ? (
              <div className="sent">
                <div className="ok">✓</div>
                <h3>Thank you, {form.name.split(' ')[0]}.</h3>
                <p>Your enquiry has reached our team. We will get back to you at <b>{form.email}</b> shortly.</p>
                <button className="btn btn-dark" onClick={() => { setForm(empty); setSent(false); }}>Send another enquiry <BtnArrow /></button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="serif">Business enquiry</h2>
                <div className="fgrid">
                  {Field({ k: 'name', label: 'Full name', req: true })}
                  {Field({ k: 'company', label: 'Organisation' })}
                  {Field({ k: 'email', label: 'Work email', req: true, type: 'email' })}
                  {Field({ k: 'phone', label: 'Phone', type: 'tel' })}
                  {Field({
                    k: 'service', label: 'Which service are you interested in?', req: true, full: true,
                    children: (
                      <select id="service" value={form.service} onChange={set('service')}>
                        <option value="">Select a service</option>
                        {contactPage.serviceOptions.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ),
                  })}
                  {Field({ k: 'goals', label: 'Your requirements', req: true, full: true, children: <textarea id="goals" value={form.goals} onChange={set('goals')} /> })}
                  <div className="hp" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></div>
                </div>
                {sendError && <p className="form-error" role="alert">{sendError}</p>}
                <div className="form-foot">
                  <p>We use your details only to respond to your enquiry. See our <Link to="/privacy-policy">privacy policy</Link>. Please do not include confidential information.</p>
                  <button type="submit" className="btn btn-dark" disabled={sending}>{sending ? 'Sending…' : <>Send Enquiry <BtnArrow /></>}</button>
                </div>
              </form>
            )}
          </div>

          <aside className="side">
            <div className="info-grid">
              <div className="info rv">
                <span className="i-ico"><InfoIcon d={<><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></>} /></span>
                <h4>Headquarters</h4><p>{contact.addressLines[0]}<br />{contact.addressLines[1]}</p>
              </div>
              <div className="info rv rv-d1">
                <span className="i-ico"><InfoIcon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>} /></span>
                <h4>Business enquiries</h4><a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <div className="info rv rv-d2">
                <span className="i-ico"><InfoIcon d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />} /></span>
                <h4>Phone</h4><a href={contact.phoneHref}>{contact.phone}</a>
              </div>
              <div className="info rv rv-d3">
                <span className="i-ico"><InfoIcon d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} /></span>
                <h4>Hours</h4><p>{contact.hours}</p>
              </div>
            </div>
            <div className="talent rv">
              <h3>Senior technology professional?</h3>
              <p>Share your profile in confidence at <a href={`mailto:${contact.talentEmail}`}>{contact.talentEmail}</a>. We reach out when a relevant role is available.</p>
            </div>
            <div className="map rv">
              <iframe title={`Map showing the ${company.legalName} headquarters in Gachibowli, Hyderabad`} loading="lazy"
                src="https://www.google.com/maps?q=PSR+Prime+Towers,+DLF+Cyber+City,+Gachibowli,+Hyderabad+500032&output=embed" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </aside>
        </div>
      </section>

      <Process eyebrow="What happens next" title="Three simple steps" steps={contactPage.steps} />
    </>
  );
}
