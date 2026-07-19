import LegalLayout from '../components/LegalLayout'
import { CONTACT } from '../data/site'

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="July 19, 2026">
      <h2>Introduction</h2>
      <p>
        This Privacy Policy explains how RoadsideMC, a program presented by CONVINI, Inc. and powered
        by Blue Collar AI, Inc. (collectively, “RoadsideMC,” “we,” “us,” or “our”), collects, uses,
        and shares information about you when you visit roadsidemc.com (the “Site”) or otherwise
        interact with us, including by submitting an inquiry through the Site.
      </p>
      <p>
        This policy covers information collected through the Site and our related sales and marketing
        activities. It does not govern the roadside assistance services delivered under a separate
        program agreement, which may be subject to additional privacy terms. By using the Site or
        submitting information to us, you acknowledge the practices described in this policy.
      </p>

      <h2>Information We Collect</h2>
      <p>We collect information in the following ways:</p>
      <h3>Information you provide to us</h3>
      <p>
        When you complete our inquiry or “Book a Call” forms, we collect the information you submit,
        which may include your name, company, role, email address, phone number, and the contents of
        your message. If you contact us by email or phone, we collect the information you choose to
        share.
      </p>
      <h3>Information collected automatically</h3>
      <p>
        When you visit the Site, we and our service providers may automatically collect standard
        technical and usage data, such as your IP address, browser type and settings, device
        information, referring and exit pages, pages viewed, and the dates and times of your visits.
        This information helps us operate, secure, and improve the Site.
      </p>
      <h3>Cookies and similar technologies</h3>
      <p>
        We and our analytics providers may use cookies, pixels, and similar technologies to
        recognize your browser, remember your preferences, and understand how the Site is used. See
        “Cookies &amp; Analytics” below for more detail.
      </p>

      <h2>How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to your inquiries and requests, and follow up about your interest in the program;</li>
        <li>Provide information about RoadsideMC, our services, pricing, and program design;</li>
        <li>Operate, maintain, secure, and improve the Site and our communications;</li>
        <li>Analyze usage trends and measure the effectiveness of our marketing;</li>
        <li>Communicate with you, including sending administrative or relationship messages; and</li>
        <li>Comply with applicable law and enforce our agreements and policies.</li>
      </ul>

      <h2>How We Share Information</h2>
      <p>We do not sell your personal information for money. We may share information as follows:</p>
      <ul>
        <li>
          <strong>Service providers and vendors:</strong> with third parties that perform services on
          our behalf, such as hosting, analytics, customer relationship management (CRM), email
          delivery, and communications, who are permitted to use the information only to provide
          those services.
        </li>
        <li>
          <strong>Affiliated companies:</strong> within our corporate family, including CONVINI, Inc.
          and Blue Collar AI, Inc., for the purposes described in this policy.
        </li>
        <li>
          <strong>Legal and compliance:</strong> when we believe disclosure is necessary to comply
          with applicable law, regulation, legal process, or governmental request, or to protect the
          rights, property, or safety of RoadsideMC, our users, or others.
        </li>
        <li>
          <strong>Business transfers:</strong> in connection with, or during negotiations of, a
          merger, financing, acquisition, reorganization, or sale of assets, or in the event of
          insolvency, in which information may be transferred as a business asset.
        </li>
      </ul>
      <p>
        We do not sell your personal information for money. To the extent “sale” or “sharing” is
        defined broadly under certain state laws to include disclosures for cross-context behavioral
        advertising, we describe your choices in “Your Privacy Rights” below.
      </p>

      <h2>Cookies &amp; Analytics</h2>
      <p>
        The Site uses cookies and similar technologies to function properly, remember your
        preferences, and help us understand how visitors use the Site. We may use third-party
        analytics services that set their own cookies and collect usage information subject to their
        own privacy policies.
      </p>
      <p>
        Most web browsers let you control cookies through their settings — you can block or delete
        cookies, or set your browser to alert you when cookies are being sent. Some browsers also
        offer a “Do Not Track” setting; because there is no common industry standard for responding
        to these signals, the Site may not respond to them. Disabling cookies may affect the
        functionality of parts of the Site.
      </p>

      <h2>Data Retention</h2>
      <p>
        We retain personal information for as long as necessary to fulfill the purposes described in
        this policy — including responding to your inquiry, maintaining our business relationship,
        and pursuing legitimate business interests — and as required to comply with our legal
        obligations, resolve disputes, and enforce our agreements. When information is no longer
        needed, we take reasonable steps to delete or de-identify it.
      </p>

      <h2>Data Security</h2>
      <p>
        We maintain reasonable administrative, technical, and physical safeguards designed to protect
        the information we collect against unauthorized access, use, alteration, and disclosure.
        However, no method of transmission over the internet or method of electronic storage is 100%
        secure, and we cannot guarantee the absolute security of your information.
      </p>

      <h2>Your Privacy Rights</h2>
      <p>
        Depending on where you live and subject to applicable law, you may have the right to request
        access to the personal information we hold about you, to request correction or deletion of
        that information, and to opt out of certain uses or disclosures of your information. You may
        also opt out of marketing communications at any time by following the unsubscribe
        instructions in our messages or by contacting us.
      </p>
      <p>
        Residents of certain states, such as California, Colorado, Connecticut, Virginia, and others,
        may have additional rights under their state privacy laws, which can include the right to
        confirm whether we process their personal information, to access or delete it, to correct
        inaccuracies, to obtain a portable copy, and to opt out of targeted advertising, the sale of
        personal information, or certain profiling. We will not discriminate against you for
        exercising these rights. To exercise any of these rights, contact us using the details below;
        we may need to verify your identity before responding.
      </p>

      <h2>Children's Privacy</h2>
      <p>
        The Site is intended for a business audience and is not directed to children. We do not
        knowingly collect personal information from children under 16. If you believe a child has
        provided us with personal information, please contact us and we will take appropriate steps
        to delete it.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. When we do, we will revise the “Last
        updated” date at the top of this page. If we make material changes, we will take additional
        steps as required by applicable law. We encourage you to review this policy periodically.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy or our privacy practices, or if you would
        like to exercise your rights, please contact us at{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or {CONTACT.phone}.
      </p>

      <p className="note">
        [Attorney to finalize and confirm all state-specific privacy disclosures before public
        launch.]
      </p>
    </LegalLayout>
  )
}
