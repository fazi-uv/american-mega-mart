import Link from "next/link";
import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How American Mega Mart collects, uses and protects your personal data — account and order details, cookies, Google AdSense advertising, and your choices.",
  // Canonical version is /privacy-policy; this alias consolidates there.
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="This policy explains what personal data American Mega Mart collects, how we use it, and the choices you have. We do not sell your personal data."
    >
      <PolicySection heading="What we collect">
        <p>
          <b>Account details:</b> your email address and a password when
          you create an account. Passwords are stored securely by our
          authentication provider and we cannot see them.
        </p>
        <p>
          <b>Order details:</b> your name, email address, phone number,
          delivery address, the items you order, and the order total.
        </p>
        <p>
          <b>Messages:</b> anything you send us by email, including
          questions, complaints and refund requests.
        </p>
        <p>
          <b>On your device only:</b> your cart and your chosen delivery
          ZIP code are stored in your browser. They are not sent to us
          except as part of an order you place.
        </p>
      </PolicySection>

      <PolicySection heading="How we use it">
        <p>
          We use your data to run the store: to take and fulfil your
          orders, send order and delivery emails, let you sign in to your
          account and see your orders, answer your questions, and improve
          the store.
        </p>
      </PolicySection>

      <PolicySection heading="Who processes it">
        <p>
          Your order and account data is stored with our database and
          authentication provider (Supabase). Order and account emails are
          sent through our email provider (Resend). They process your data
          only to provide those services to us, and only as the law
          requires.
        </p>
      </PolicySection>

      <PolicySection heading="What we do not do">
        <p>
          We do not sell, rent or trade your personal data. We do not
          share it with advertisers, and we do not use it for advertising
          on other sites.
        </p>
      </PolicySection>

      <PolicySection heading="Cookies and browser storage">
        <p>
          The store uses browser storage (not tracking cookies) to keep
          your cart and your delivery location on your own device, and a
          secure cookie to keep you signed in. Clearing your browser data
          removes them; you will simply need to sign in again and re-add
          items to your cart.
        </p>
      </PolicySection>

      <PolicySection heading="Advertising and Google AdSense">
        <p>
          We may show ads served by Google AdSense. Google and its
          partners use cookies, including the DoubleClick cookie, to serve
          ads based on your visits to this and other websites. You can opt
          out of personalised advertising in your{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline"
          >
            Google Ads Settings
          </a>
          , and you can learn how Google uses data from sites that use its
          services on{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline"
          >
            Google&apos;s partner-sites policy page
          </a>
          . We do not
          give Google your name, email address, or order details.
        </p>
      </PolicySection>

      <PolicySection heading="How long we keep it">
        <p>
          We keep order records for as long as we need them to fulfil
          orders, handle refunds and complaints, and meet our legal and
          accounting duties. Account data is kept while your account is
          active.
        </p>
      </PolicySection>

      <PolicySection heading="Your choices">
        <p>
          You can ask us for a copy of the personal data we hold about you,
          ask us to correct it, or ask us to delete your account and its
          data. Email{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>{" "}
          and we will help. Some order records may need to be kept for
          legal or accounting reasons even after your account is deleted.
        </p>
      </PolicySection>

      <PolicySection heading="Children">
        <p>
          The store is intended for adults. We do not knowingly collect
          personal data from children. If you believe a child has given us
          personal data, email us and we will delete it.
        </p>
      </PolicySection>

      <PolicySection heading="Changes and contact">
        <p>
          We may update this policy from time to time; the version on this
          page is the current one. Questions about your data? Email us at{" "}
          <Link href="/contact" className="font-semibold text-navy underline">
            orders@americanmegamart.com
          </Link>
          .
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
