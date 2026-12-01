import { Link } from 'react-router-dom';
import LegalPage, { LegalSection } from '../components/LegalPage';
import MailingAddress from '../components/MailingAddress';
import TermsEs from '../i18n/es/TermsEs';
import { useLang } from '../i18n/useLang';
import {
  BUSINESS_NAME, LEGAL_BUSINESS_NAME, EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF,
  SMS_TERMS_LAST_UPDATED, TERMS_LAST_UPDATED,
} from '../config/site';
import { LAUNCH_DEPOSIT } from '../config/launchDeposit';

const linkClass = 'text-brand-orange underline hover:text-white transition-colors';

export default function Terms() {
  // The English below is what carriers reviewed; Spanish is a separate, reviewed-later file.
  if (useLang() === 'es') return <TermsEs />;

  return (
    <LegalPage title="Terms of Service" lastUpdated={TERMS_LAST_UPDATED}>
      <p>
        These Terms of Service ("Terms") govern your use of cgstrategic.dev and the services provided
        by {LEGAL_BUSINESS_NAME} ("Company," "we," "our," or "us"). By using this website or our
        services, you agree to these Terms. If you do not agree, please do not use them.
      </p>

      <LegalSection title="1. Services Provided">
        <p>
          {LEGAL_BUSINESS_NAME} provides digital infrastructure engineering, custom web applications, AI
          integration, and workflow automation services. Specific deliverables, timelines, and costs
          will be outlined in a separate Statement of Work (SOW) or Master Services Agreement (MSA)
          for your specific project. If those documents conflict with these Terms, the signed
          agreement controls.
        </p>
      </LegalSection>

      <LegalSection title="2. Use of This Website">
        <p>
          You may use this website for lawful purposes only. Do not attempt to disrupt the site,
          gain unauthorized access to it, or submit false or misleading information through our
          forms. The interactive demos on this site are examples of our work and are provided for
          demonstration purposes only.
        </p>
      </LegalSection>

      <LegalSection title="3. Intellectual Property">
        <p>
          Unless explicitly stated otherwise in your specific contract, all pre-existing codebases,
          automation templates, and proprietary frameworks used to construct your solution remain the
          intellectual property of {LEGAL_BUSINESS_NAME}. Clients receive a license to use the deployed
          final product as intended. The content, design, and code of this website belong to{' '}
          {LEGAL_BUSINESS_NAME} and may not be copied without our permission.
        </p>
      </LegalSection>

      <LegalSection title="4. Disclaimer and Limitation of Liability">
        <p>
          This website and its content are provided "as is," without warranties of any kind. To the
          fullest extent allowed by law, {LEGAL_BUSINESS_NAME} is not liable for any indirect,
          incidental, or consequential damages arising from your use of this website.
        </p>
      </LegalSection>

      <LegalSection title="5. Privacy">
        <p>
          Our <Link to="/privacy" className={linkClass}>Privacy Policy</Link> explains how we collect,
          use, and protect your information.
        </p>
      </LegalSection>

      <LegalSection id="launch-deposit" title="6. Launch Deposit">
        <p>
          Missed-Call Rescue is in development. Joining its launch list is free. Separately, and
          only if you choose to, you may place an optional deposit of{' '}
          {LAUNCH_DEPOSIT.display} to hold a place in the first group of customers we open the app
          to. These terms apply to that deposit.
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>
            The deposit is {LAUNCH_DEPOSIT.display} and it is optional. It is not a purchase of a
            plan, it does not start a subscription, and it is not required to join the launch list
            or to become a customer later.
          </li>
          <li>
            It is credited in full to your first invoice when you sign up for a plan at launch.
          </li>
          <li>
            It is refundable in full, on request, at any time before the app opens. Reply to your
            payment receipt or email us at{' '}
            <a href={EMAIL_HREF} className={linkClass}>{EMAIL}</a> and we will refund it. You do not
            have to give a reason.
          </li>
          <li>
            If we do not launch Missed-Call Rescue, the deposit is refunded automatically, in full,
            without you asking.
          </li>
          <li>
            There are no other charges. We will not bill you anything further unless and until you
            sign up for a plan at launch, at prices published before you do.
          </li>
          <li>
            Holding a place is not a promise of a launch date, and no launch date has been
            committed. Payments are processed by our payment provider; we do not store your card
            details.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Governing Law">
        <p>These Terms are governed by the laws of the State of Florida.</p>
      </LegalSection>

      <LegalSection id="sms" title="SMS Terms">
        <p>
          We run two separate text messaging programs. Each has its own optional opt-in checkbox on
          our <Link to="/contact" className={linkClass}>contact form</Link>, so you can join either
          one, both, or neither.
        </p>

        <h3 className="text-white font-bold text-lg mt-2">Program 1: Client Messaging</h3>
        <p>
          <strong className="text-white">Program name:</strong> CG Strategic Enterprises Client Messaging
        </p>
        <p>
          <strong className="text-white">Description:</strong> If you opt in, {BUSINESS_NAME} will send
          you text messages about inquiries you submit, appointment scheduling and reminders, and
          project status updates.
        </p>
        <p>Message frequency varies.</p>

        <h3 className="text-white font-bold text-lg mt-2">Program 2: News &amp; Offers</h3>
        <p>
          CG Strategic Enterprises News &amp; Offers — occasional news, tips, and promotional offers for subscribers who opt in separately. Up to 4 messages per month.
        </p>

        <h3 className="text-white font-bold text-lg mt-2">How to opt in</h3>
        <p>
          Check the text message consent box for the program you want on
          our <Link to="/contact" className={linkClass}>contact form</Link> and provide your mobile
          number. Both checkboxes are optional and unchecked by default. Consent is not a condition of
          purchase.
        </p>

        <h3 className="text-white font-bold text-lg mt-2">Terms that apply to both programs</h3>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>Message and data rates may apply.</li>
          <li>Reply STOP to cancel at any time. After you send STOP, we will send one confirmation message and no further messages.</li>
          <li>Replying STOP stops all text messages from our number, for both programs.</li>
          <li>
            Reply HELP for help, or contact us at{' '}
            <a href={EMAIL_HREF} className={linkClass}>{EMAIL}</a> or{' '}
            <a href={PHONE_HREF} className={linkClass}>{PHONE_DISPLAY}</a>.
          </li>
          <li>Carriers are not liable for delayed or undelivered messages.</li>
        </ul>
        <p>
          For details on how we handle your mobile number and consent, see our{' '}
          <Link to="/privacy" className={linkClass}>Privacy Policy</Link>.
        </p>
        {/* The SMS programs' own date: it does not move when another section
            of this page changes. See SMS_TERMS_LAST_UPDATED. */}
        <p className="text-sm text-slate-400">SMS Terms last updated: {SMS_TERMS_LAST_UPDATED}</p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <MailingAddress />
        <p>
          Email: <a href={EMAIL_HREF} className={linkClass}>{EMAIL}</a><br />
          Phone: <a href={PHONE_HREF} className={linkClass}>{PHONE_DISPLAY}</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
