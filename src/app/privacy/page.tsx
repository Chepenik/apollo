import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and Terms",
  description: "What the Running Apollo website collects, who receives form answers, and the terms for using the protocol.",
};

export default function Privacy() {
  return (
    <main className="min-h-screen bg-[#301f13] text-[#f4eae4] px-6 py-10">
      <div className="max-w-2xl mx-auto space-y-4 leading-relaxed">
        <Link href="/" className="underline">Home</Link>
        <h1 className="text-3xl font-bold">Privacy and terms</h1>

        <h2 className="text-xl font-semibold pt-4">Privacy</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            The endorse and feedback forms send what you type to The Foot Collective by email, using a
            service called FormSubmit. The feedback form asks for your name, email and message. The
            endorse form asks for your name, email, profession, credentials, company and who sent you.
          </li>
          <li>This website does not keep its own copy of form answers.</li>
          <li>We use Google Analytics to see how the site is used. It sets cookies and sends usage data to Google.</li>
          <li>The site is hosted by Vercel, which processes requests, including IP addresses, to deliver it.</li>
        </ul>

        <h2 className="text-xl font-semibold pt-4">Terms</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Apollo is general information, not medical advice, and does not replace care from a health
            professional. If you are injured or in pain, ask one before changing your footwear or training.
          </li>
          <li>The site is free and provided as is. Tips are optional. Bitcoin payments cannot be reversed.</li>
        </ul>

        <h2 className="text-xl font-semibold pt-4">Contact</h2>
        <p>
          Questions about this website or your data:{" "}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </main>
  );
}
