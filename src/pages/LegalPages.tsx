import React from 'react';
import { PageHead } from '../components/Blocks';

function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHead title={title}>Last updated: June 5, 2026</PageHead>
      <div className="wrap" style={{ paddingBottom: 'var(--s9)' }}><div className="prose">{children}</div></div>
    </>
  );
}

export function TermsPage() {
  return (
    <Legal title="Terms and conditions">
      <h2>1. Agreement to Terms</h2>
      <p>By accessing our website and using our services, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree with any part of these terms, you may not use our services.</p>
      <h2>2. Services Provided</h2>
      <p>BuildSoft IT Solutions provides software development, mobile application development, web design, and IT consulting services. The specific scope of work, deliverables, and timelines will be detailed in a separate Statement of Work (SOW) or Service Agreement signed by both parties.</p>
      <h2>3. Intellectual Property</h2>
      <p>Unless otherwise agreed upon in writing, all intellectual property rights for custom software developed by BuildSoft IT Solutions shall transfer to the client upon full payment of all outstanding invoices related to the project.</p>
      <h2>4. Governing Law</h2>
      <p>These Terms shall be governed and construed in accordance with the laws of India, specifically the jurisdiction of courts in Nagpur, Maharashtra, without regard to its conflict of law provisions.</p>
    </Legal>
  );
}

export function PrivacyPage() {
  return (
    <Legal title="Privacy policy">
      <h2>1. Information We Collect</h2>
      <p>
        We may collect personal identification information from Users in a variety of ways, including when Users visit our site, fill out a form, and in connection with other activities. Users may be asked for name, email address, and phone number.
      </p>
      <h2>2. How We Protect Your Information</h2>
      <p>
        We adopt appropriate data collection, storage and processing practices and security measures to protect against unauthorized access, alteration, disclosure or destruction of your personal information. We do not sell or share client data with third parties.
      </p>
    </Legal>
  );
}

export function RefundPage() {
  return (
    <Legal title="Refund and cancellation policy">
      <p>
        At BuildSoft IT Solutions, we strive to ensure our clients are completely satisfied. However, due to the nature of custom software development, our refund policy is structured as follows:
      </p>
      <h2>1. Project Cancellations</h2>
      <p>If a client wishes to cancel a project before work has commenced, a full refund of any advance payment will be issued within 10-15 business days to the original payment method.</p>
      <p>If a project is cancelled after work has commenced, the client will be billed for the hours worked up to the point of cancellation. If the advance payment exceeds the value of the work completed, the balance will be refunded.</p>
      <h2>2. Milestone-Based Projects</h2>
      <p>
        For projects divided into milestones, payments made for completed and approved milestones are non-refundable. If you choose to terminate the contract during an active milestone, you will be billed pro-rata for the work done.
      </p>
    </Legal>
  );
}
