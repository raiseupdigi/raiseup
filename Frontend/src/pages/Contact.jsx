import { useState } from 'react';
import SplitText from '../components/SplitText.jsx';
import Process from '../components/Process.jsx';
import { Aurora } from '../components/PageBits.jsx';
import { BtnArrow } from '../components/Icons.jsx';
import { contact } from '../data/content.js';
import { contactPage } from '../data/pages.js';
import useTitle from '../hooks/useTitle.js';

const empty = { name: '', company: '', email: '', phone: '', service: '', goals: '' };

const InfoIcon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

export default function Contact() {
  useTitle('Contact');
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid work email';
    if (!form.service) e.service = 'Please pick a service';
    if (!form.goals.trim()) e.goals = 'Tell us a little about your goals';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    // No backend yet: hand the enquiry to the visitor's email app.
    const body = `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\nGoals:\n${form.goals}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`New enquiry: ${form.service}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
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
          <span className="eyebrow rv" style={{ justifyContent: 'center' }}><i></i>Contact us</span>
          <SplitText as="h1" spark text="Let's talk about your growth." />
          <p className="hero-sub rv rv-d2">Planning a campaign, a launch or a senior tech hire? Share a few details and the right person from our team will get in touch.</p>
        </div>
      </section>

      <section className="contact-sec">
        <div className="wrap contact-grid">
          <div className="form-card rv">
            {sent ? (
              <div className="sent">
                <div className="ok">✓</div>
                <h3>Thanks, {form.name.split(' ')[0]}!</h3>
                <p>Your email app should have opened with your message ready to send. If it did not, write to us at <a href={`mailto:${contact.email}`}><b>{contact.email}</b></a>.</p>
                <button className="btn btn-dark" onClick={() => { setForm(empty); setSent(false); }}>Send another <BtnArrow /></button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="serif">Tell us about your project</h2>
                <div className="fgrid">
                  {Field({ k: 'name', label: 'Full name', req: true })}
                  {Field({ k: 'company', label: 'Company' })}
                  {Field({ k: 'email', label: 'Work email', req: true, type: 'email' })}
                  {Field({ k: 'phone', label: 'Phone', type: 'tel' })}
                  {Field({
                    k: 'service', label: 'What do you need help with?', req: true, full: true,
                    children: (
                      <select id="service" value={form.service} onChange={set('service')}>
                        <option value="">Select a service</option>
                        {contactPage.serviceOptions.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ),
                  })}
                  {Field({ k: 'goals', label: 'Your goals', req: true, full: true, children: <textarea id="goals" value={form.goals} onChange={set('goals')} /> })}
                </div>
                <div className="form-foot">
                  <p>By sending this form you agree to our privacy policy. We never share your details.</p>
                  <button type="submit" className="btn btn-dark">Send message <BtnArrow /></button>
                </div>
              </form>
            )}
          </div>

          <aside className="side">
            <div className="info-grid">
              <div className="info rv">
                <span className="i-ico"><InfoIcon d={<><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></>} /></span>
                <h4>Office</h4><p>{contactPage.office[0]}<br />{contactPage.office[1]}</p>
              </div>
              <div className="info rv rv-d1">
                <span className="i-ico"><InfoIcon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>} /></span>
                <h4>New business</h4><a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <div className="info rv rv-d2">
                <span className="i-ico"><InfoIcon d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />} /></span>
                <h4>Phone</h4><a href={contact.phoneHref}>{contact.phone}</a>
              </div>
              <div className="info rv rv-d3">
                <span className="i-ico"><InfoIcon d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} /></span>
                <h4>Hours</h4><p>{contactPage.hours}</p>
              </div>
            </div>
            <div className="talent rv">
              <h3>Senior technologist?</h3>
              <p>Share your profile in confidence at <a href={`mailto:${contactPage.talentEmail}`}>{contactPage.talentEmail}</a>. We only reach out when a role truly fits.</p>
            </div>
            <div className="map rv">
              <iframe title="Map showing the Raise Up Digital office in Gachibowli, Hyderabad" loading="lazy"
                src="https://www.google.com/maps?q=Shanta+Sriram+Building,+PSR+Prime+Towers+Rd,+DLF+Cyber+City,+Gachibowli,+Hyderabad,+Telangana+500032&output=embed" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </aside>
        </div>
      </section>

      <Process eyebrow="What happens next" title="Three simple steps" steps={contactPage.steps} />
    </>
  );
}
