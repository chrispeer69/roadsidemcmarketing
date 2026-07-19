import LegalLayout from '../components/LegalLayout'
import { CONTACT } from '../data/site'

export default function Terms() {
  return (
    <LegalLayout title="Terms & Conditions" lastUpdated="July 19, 2026">
      <h2>Acceptance of Terms</h2>
      <p>
        These Terms &amp; Conditions (the “Terms”) govern your access to and use of roadsidemc.com
        (the “Site”), operated by RoadsideMC, a program presented by CONVINI, Inc. and powered by
        Blue Collar AI, Inc. (collectively, “RoadsideMC,” “we,” “us,” or “our”). By accessing or
        using the Site, you agree to be bound by these Terms and by our Privacy Policy. If you do not
        agree, please do not use the Site.
      </p>

      <h2>Description of Service</h2>
      <p>
        The Site is a marketing and informational resource that describes RoadsideMC's white-label
        roadside assistance program and lets prospective business partners request information or
        schedule a call. The Site itself does not provide roadside assistance services. Any roadside
        program coverage, service levels, pricing, and obligations are governed exclusively by
        separate written agreements between RoadsideMC and the applicable business partner. Nothing
        on the Site constitutes an offer, guarantee, or binding commitment to provide services.
      </p>

      <h2>Use of the Site</h2>
      <p>
        You may use the Site only for lawful purposes and in accordance with these Terms. You agree
        not to:
      </p>
      <ul>
        <li>Use the Site in any way that violates any applicable law or regulation;</li>
        <li>
          Attempt to gain unauthorized access to the Site, its servers, or any connected systems or
          networks;
        </li>
        <li>
          Interfere with or disrupt the operation of the Site, including by introducing malware,
          viruses, or other harmful code;
        </li>
        <li>
          Use any automated means (such as scrapers or bots) to access or collect data from the Site
          without our prior written permission; or
        </li>
        <li>
          Submit false, misleading, or fraudulent information, or impersonate any person or entity.
        </li>
      </ul>

      <h2>Intellectual Property</h2>
      <p>
        The Site and its contents — including text, graphics, layout, design, and the RoadsideMC,
        CONVINI, Inc., and Blue Collar AI, Inc. names, logos, and marks — are owned by or licensed to
        us and are protected by intellectual property laws. Except as expressly permitted, you may
        not copy, reproduce, distribute, modify, publicly display, or create derivative works from
        any part of the Site without our prior written consent.
      </p>

      <h2>Third-Party Brand Names</h2>
      <p>
        Any third-party brand names shown on the Site — including vehicle manufacturer names and
        insurer names — are the vehicles and insurers that our covered customers drive and carry.
        They are used for descriptive and identification purposes only. RoadsideMC is independent and
        is not affiliated with, endorsed by, sponsored by, or partnered with any of those companies.
        All third-party names, trademarks, and marks are the property of their respective owners.
      </p>

      <h2>Inquiry Submissions</h2>
      <p>
        Information you submit through the Site's forms is handled in accordance with our Privacy
        Policy. By submitting information, you represent and warrant that the information is accurate
        and that you are authorized to provide it, including on behalf of any company you identify.
        You are responsible for maintaining the accuracy of the information you provide.
      </p>

      <h2>Disclaimers</h2>
      <p>
        The Site and all content are provided on an “as is” and “as available” basis, without
        warranties of any kind, whether express, implied, or statutory, including but not limited to
        implied warranties of merchantability, fitness for a particular purpose, title, and
        non-infringement. We do not warrant that the Site will be uninterrupted, error-free, or
        secure, or that any information on the Site is accurate, complete, or current.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by applicable law, in no event will RoadsideMC, CONVINI,
        Inc., Blue Collar AI, Inc., or their respective officers, directors, employees, or agents be
        liable for any indirect, incidental, special, consequential, exemplary, or punitive damages,
        or for any loss of profits, revenue, data, or goodwill, arising out of or relating to your
        use of, or inability to use, the Site, whether based in contract, tort, or any other legal
        theory, even if advised of the possibility of such damages. To the fullest extent permitted
        by law, our total aggregate liability arising out of or relating to the Site will not exceed
        one hundred U.S. dollars (US $100).
      </p>

      <h2>Indemnification</h2>
      <p>
        You agree to indemnify, defend, and hold harmless RoadsideMC, CONVINI, Inc., Blue Collar AI,
        Inc., and their respective officers, directors, employees, and agents from and against any
        claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees,
        arising out of or in any way connected with your access to or use of the Site, your violation
        of these Terms, or your violation of any rights of a third party.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms and any dispute arising out of or relating to them or the Site are governed by
        the laws of the State of Ohio, without regard to its conflict of laws principles. You agree
        that the exclusive venue for any dispute will be the state or federal courts located in
        Franklin County, Ohio, and you consent to the personal jurisdiction of those courts.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. When we do, we will revise the “Last updated”
        date at the top of this page. Your continued use of the Site after changes become effective
        constitutes your acceptance of the revised Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms may be directed to us at{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or {CONTACT.phone}.
      </p>

      <p className="note">[Attorney to finalize before public launch.]</p>
    </LegalLayout>
  )
}
