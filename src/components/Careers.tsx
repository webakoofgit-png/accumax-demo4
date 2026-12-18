import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, FileText, Mail, Upload, X } from 'lucide-react';
import { Heading } from './Heading';
import { COMPANY, SERVICE_OPTIONS } from '../data';
import { FIELD_IMAGES } from '../field-images';
import { CAREER_EXPERIENCE, resumeError, validateResume } from '../careers/application';
import { useWeb3Form } from '../forms/useWeb3Form';
import { PhoneInput } from '../forms/PhoneInput';
import './careers.css';

const Required = () => <span className="career-required" aria-hidden="true">*</span>;
const CAREER_SERVICE_OPTIONS = SERVICE_OPTIONS.map(area => area === 'GIS Erection & Testing' ? 'GIS Erection & Supervision' : area);

export function Careers() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [resume, setResume] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const { busy, sent, error, clear, send } = useWeb3Form();
  useEffect(() => { if (sent) statusRef.current?.focus(); }, [sent]);

  const prepare = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!resume || fileError || busy) return;
    const values = new FormData(event.currentTarget);
    values.delete('resume');
    values.set('attachment', resume);
    await send(values, 'Career application', 'Careers application', () => validateResume(resume));
  };

  return <div className="careers-page">
    <section className="section careers-hero" aria-labelledby="careers-title">
      <div className="careers-hero-copy">
        <span className="eyebrow">WORK WITH ACCUMAX</span>
        <Heading as="h1" id="careers-title">Build your next chapter with us.</Heading>
        <p>Bring your skills to the systems that power industry. Introduce yourself to Accumax Controls and tell us where you want to make an impact.</p>
        <a className="site-cta" href="#career-application"><span className="button-label">Introduce yourself</span></a>
      </div>
      <figure className="careers-team-image"><img src={FIELD_IMAGES.team} alt="The Accumax Controls team" loading="eager" /><figcaption>PEOPLE. PRACTICAL THINKING. SHARED PROGRESS.</figcaption></figure>
    </section>

    <section className="section careers-application-layout" aria-label="Career opportunities and application">
      <aside className="careers-introduction">
        <span className="eyebrow">YOUR NEXT STEP</span>
        <Heading as="h2">Put your expertise into practice.</Heading>
        <p>Our work connects engineering, equipment and execution across substations, automation, renewable energy and electrical infrastructure.</p>
        <p>Whether you are starting out or bringing site experience, share your background and the discipline you would like to work in.</p>
        <Heading as="h3">Areas you can contribute</Heading>
        <ul className="career-disciplines">{CAREER_SERVICE_OPTIONS.map(area => <li key={area}><Check size={16} aria-hidden="true" />{area}</li>)}</ul>
        <div className="career-direct-contact"><Mail size={20} aria-hidden="true" /><div><strong>Prefer to email us?</strong><a href={`mailto:${COMPANY.emails[0]}?subject=Career%20application`}>{COMPANY.emails[0]}</a><small>Include your introduction and attach your resume.</small></div></div>
      </aside>

      <form id="career-application" className="career-form" ref={formRef} onSubmit={prepare} onChange={clear} aria-busy={busy} aria-labelledby="career-form-title">
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" />
        <div className="career-form-heading"><span className="eyebrow">CAREER APPLICATION</span><Heading as="h2" id="career-form-title">Tell us about yourself.</Heading></div>
        <fieldset disabled={busy}>
          <legend><span>01</span> Personal details</legend>
          <div className="career-field-grid">
            <label htmlFor="career-name">Full name <Required /><input id="career-name" name="name" autoComplete="name" placeholder="Your full name" required maxLength={100} /></label>
            <label htmlFor="career-email">Email address <Required /><input id="career-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
            <label htmlFor="career-phone">Phone number <Required /><PhoneInput id="career-phone" placeholder="9876543210" /></label>
            <label htmlFor="career-city">Current location <Required /><input id="career-city" name="city" autoComplete="address-level2" placeholder="City, state" required maxLength={120} /></label>
          </div>
        </fieldset>
        <fieldset disabled={busy}>
          <legend><span>02</span> Your background</legend>
          <div className="career-field-grid">
            <label htmlFor="career-education">Education / qualification <Required /><input id="career-education" name="education" placeholder="e.g. Diploma / BE in Electrical Engineering" required maxLength={160} /></label>
            <label htmlFor="career-interest">Area of interest <Required /><select id="career-interest" name="interest" required defaultValue=""><option value="" disabled>Select a service</option>{CAREER_SERVICE_OPTIONS.map(area => <option key={area}>{area}</option>)}</select></label>
            <label htmlFor="career-experience">Total experience <Required /><select id="career-experience" name="experience" required defaultValue=""><option value="" disabled>Select your experience</option>{CAREER_EXPERIENCE.map(value => <option key={value}>{value}</option>)}</select></label>
            <label htmlFor="career-notice">Availability / notice period <span className="career-optional">(optional)</span><select id="career-notice" name="notice" defaultValue=""><option value="">Select availability</option>{['Immediate', 'Within 15 days', 'Within 30 days', 'Within 60 days', 'Within 90 days', 'To be discussed'].map(value => <option key={value}>{value}</option>)}</select></label>
          </div>
        </fieldset>
        <fieldset disabled={busy}>
          <legend><span>03</span> Your introduction &amp; resume</legend>
          <label htmlFor="career-message">Tell us about your skills and interests <Required /><textarea id="career-message" name="message" rows={4} required maxLength={2000} placeholder="Share your relevant skills, project or site experience, and the kind of work you are looking for." /></label>
          <label className="career-resume-label" htmlFor="career-resume">Resume / CV <Required /></label>
          <div className={`career-upload${fileError ? ' has-error' : ''}`}>
            {resume ? <FileText size={26} aria-hidden="true" /> : <Upload size={26} aria-hidden="true" />}
            <div><strong>{resume ? resume.name : 'Choose your resume'}</strong><span>{resume ? `${(resume.size / 1024).toFixed(0)} KB · Ready to attach` : 'PDF, DOC or DOCX · Maximum 2 MB'}</span></div>
            <input ref={fileRef} id="career-resume" name="resume" type="file" accept=".pdf,.doc,.docx" required aria-describedby="career-file-help" aria-invalid={Boolean(fileError)} onChange={event => {
              const file = event.target.files?.[0] ?? null;
              const problem = file ? resumeError(file) : '';
              setFileError(problem ?? ''); setResume(problem ? null : file);
              if (problem) event.target.value = '';
            }} />
          </div>
          <div id="career-file-help" className="career-file-help">{fileError ? <span role="alert">{fileError}</span> : 'Your resume will be included as an attachment in your application email.'}</div>
          {resume && <button className="career-remove-file" type="button" onClick={() => { setResume(null); setFileError(''); clear(); if (fileRef.current) fileRef.current.value = ''; }}><X size={14} aria-hidden="true" /><span className="button-label">Remove file</span></button>}
        </fieldset>
        <label className="career-consent"><input type="checkbox" name="consent" required disabled={busy} /><span>I agree to share my details and resume with Accumax Controls for recruitment. <Required /></span></label>
        {error && <p className="career-error" role="alert">{error}</p>}
        <div className="career-form-footer"><button className="button" type="submit" disabled={busy || sent} aria-busy={busy}><span className="button-label">{busy ? 'Submitting application…' : sent ? 'Application submitted' : 'Submit application'}</span></button></div>
        {sent && <div className="career-draft-status" role="status" ref={statusRef} tabIndex={-1}>
          <strong>Your application has been sent successfully.</strong><p>Thank you for your interest in Accumax Controls. Our team will review your details and resume.</p>
        </div>}
      </form>
    </section>
  </div>;
}
