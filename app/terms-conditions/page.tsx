import LegalShell, {
  LegalSection,
  LegalList,
  LegalSubsection,
} from "../components/LegalShell";

export const metadata = {
  title: "Terms and Conditions — Maxella",
  description: "Maxella Terms and Conditions. Effective Date: 30 October 2025.",
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms and Conditions" effectiveDate="Effective Date: 30 October 2025">
      {/* Introduction */}
      <article className="flex flex-col gap-3">
        <h2 className="font-[var(--font-poppins)] font-semibold text-[#2b2a30] text-[20px] md:text-[24px] leading-[1.4]">
          Introduction
        </h2>
        <p className="font-[var(--font-dm-sans)] text-[#565560] text-[15px] md:text-[16px] leading-[1.6]">
          Please read these terms and conditions carefully before signing up to the Maxella
          Application.
        </p>
      </article>

      <LegalSection number={1} title="Terms of Use">
        <p>
          1.1. These Terms and Conditions constitute a legally binding agreement made between you,
          whether personally or on behalf of an entity (&ldquo;you&rdquo; or &ldquo;user&rdquo;) and
          [Suretree a company registered under the laws of Nigeria and having its registered
          address at 256 Murtala Mohammed Way, Yaba,, Lagos] (&ldquo;Suretree&rdquo;,
          &ldquo;we,&rdquo; &ldquo;us&rdquo; or &ldquo;our&rdquo;), concerning your access to and
          use of the &lsquo;MAXELLA APP&rsquo; and all associated tools as well as any other media
          form, media channel, or related, linked, or otherwise connected thereto (collectively,
          the &ldquo;App&rdquo;).
        </p>
        <p>
          1.2. This document (referred to as our &lsquo;Terms &amp; Conditions&rsquo; or
          &lsquo;T&amp;Cs&rsquo;) gives you information about the terms upon which we agree to
          provide, permit and allow you access and use of the App. All your dealings on the App
          shall be in strict compliance with the policies, regulations, codes of conduct and ethics
          as applicable. You are advised to familiarize yourself with these policies, regulations,
          codes of conduct and ethics.
        </p>
        <p>
          1.3. By accessing and using any of the features, functionalities, options and products
          (&ldquo;Services&rdquo;) you are agreeing to these Terms. If you do not agree to these
          Terms, please do not use or access the Services. If you will be using the Services on
          behalf of an entity (such as on behalf of your employer), you agree to these Terms on
          behalf of that entity and its affiliates and you represent that you have the authority to
          do so. In such a case, &ldquo;you&rdquo; and &ldquo;your&rdquo; will refer to that entity
          as well as yourself.
        </p>
        <p>
          1.4. We reserve the right to revise these Terms and Conditions at any time, and/or issue
          supplemental terms and conditions at its sole discretion by posting an updated version to
          the App and notifying users via all channels on the App. These supplemental terms and
          conditions are incorporated by reference to these Terms and Conditions of use. You agree
          that it becomes an obligation that you visit this page periodically to review the most
          current Terms. By continuing to access or use the Services after updated terms have been
          posted, you agree to be bound by the updated Terms. Certain portions of the Services or
          Products may have additional terms and conditions and by continuous use of this App, you
          agree to be bound by such terms and conditions.
        </p>
      </LegalSection>

      <LegalSection number={2} title="Definitions">
        <LegalList
          ordered
          items={[
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;Affiliate&rdquo;</strong>{" "}
              means an entity that, directly or indirectly, controls, is under the control of, or
              is under common control with a party, where control means having sufficient
              controlling interest to ensure that the activities and business of that Affiliate are
              conducted in accordance with the wishes of that entity or the right to receive the
              majority of the income of that Affiliate on any distribution by it of all of its
              income or the majority of its assets on a winding up.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;Agreement&rdquo;</strong>{" "}
              means this Terms and Conditions.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">
                &ldquo;Actual Services&rdquo;
              </strong>{" "}
              means …….
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;App&rdquo;</strong> means the
              Maxella App and any other software application, including any version updates,
              upgrades and replacements, made and developed by Suretree for use on any device or
              gadget.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;Content&rdquo;</strong> means
              all the information provided in Maxella Application including all text, images, audio
              content, videos, designs, graphics, information, logos, downloadable content,
              software, and any other content contained therein and all patents, copyrights,
              trademarks, service marks, intellectual property and/or other.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">
                &lsquo;Data Protection Regulations&rsquo;
              </strong>{" "}
              means the General Application and Implementation Directive (GAID) 2025 and the
              Nigerian Data Protection Act 2023.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;Force Majeure&rdquo;</strong>{" "}
              means unusual and unforeseeable circumstances beyond your control, the consequences
              of which could not have been avoided even if all due care had been exercised.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;User(s)&rdquo;</strong> means
              the App users or any persons or entities who have accessed and or made use of the
              App.
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">&ldquo;Services&rdquo;</strong>{" "}
              means ……
            </>,
            <>
              <strong className="font-semibold text-[#2b2a30]">
                &ldquo;Special services&rdquo;
              </strong>{" "}
              services which will be provided by a Third-Party Independent Contractor available to
              users on the App. The provision of Special Services shall attract an administrative
              fee, in addition to the cost of the Special Services provided by the Independent
              Contractor as stated in the definition section of this Agreement.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection number={3} title="Disclaimer/Limitation of Liability/Indemnity">
        <p>
          3.1. You expressly agree that your use of, or inability to use App is at your sole risk.
          The Services on the App are provided on an &lsquo;as is&rsquo; and &lsquo;as-available&rsquo; for use,
          without warranties of any kind, either express or implied, including all implied
          warranties of merchantability, fitness for a particular purpose, title and
          non-infringement to the fullest extent permitted by law.
        </p>
        <p>
          3.2. Suretree its Directors, Officers, Employees, Affiliates, Agents or Contractors,
          disclaims all warranties, express or implied, in connection with the app and your use
          thereof, including, without limitation, the implied warranties of merchantability,
          fitness for a particular purpose, and non-infringement.
        </p>
        <p>
          3.3. Suretree makes no warranties or representations about the accuracy or completeness
          of the App&rsquo;s content or the content of any websites linked to this App and we
          assume no liability or responsibility for any;
        </p>
        <LegalList
          items={[
            "errors, mistakes, or inaccuracies of content and materials,",
            "personal injury or property damage, of any nature whatsoever, resulting from your access to and use of the App,",
            "any unauthorized access to or use of our secure servers and/or any and all personal information and/or financial information stored therein,",
            "any interruption or cessation of transmission to or from the App,",
            "any bugs, viruses, trojan horses, or the like which may be transmitted to or through the App by any third party, and/or",
            "any errors or omissions in any content and materials or for any loss or damage of any kind incurred as a result of the use of any content posted, transmitted, or otherwise made available via the App. we do not warrant, endorse, guarantee, or assume responsibility for any product or service advertised or offered by a third party through the App, any hyperlinked website, or any website or mobile application featured in any banner or other advertising, and we will not be a party to or in any way be responsible for monitoring any transaction between you and any third-party providers of products or services. As with the purchase of a product or service through any medium or in any environment, you should use your best judgment and exercise caution where appropriate.",
          ]}
        />
        <p>
          3.4. In no event will Suretree, its affiliates, directors, employees, or agents be liable
          to users or any third party for any direct, indirect, consequential, exemplary,
          incidental, special, or punitive damages, including lost profit, loss of data, or other
          damages arising from your use of the App, even if we have been advised of the possibility
          of such damages. By this present, Users agree that any statutory or common law rights
          which make any exceptions to any laws on limitation of liability or exclusion terms are
          excluded from and are inapplicable to this agreement.
        </p>
        <p>
          3.5. You agree to defend, indemnify, and hold Suretree harmless, including our
          subsidiaries, affiliates, and all of our respective officers, agents, partners, and
          employees, from and against any loss, damage, liability, claim, or demand, including
          reasonable attorneys&rsquo; fees and expenses, made by any third party due to or arising
          out of:
        </p>
        <LegalList
          items={[
            "use of the App;",
            "breach of these Terms of Use;",
            "any breach of your representations and warranties set forth in these Terms of Use;",
            "your violation of the rights of a third party, including but not limited to intellectual property rights;",
            "any overt harmful act toward any other user of the App with whom you connected via the App.",
          ]}
        />
        <p>
          3.6. Notwithstanding the foregoing, we reserve the right, at your expense, to assume the
          exclusive defence and control of any matter for which you are required to indemnify us,
          and you agree to cooperate, at your expense, with our defence of such claims. We will use
          reasonable efforts to notify you of any such claim, action, or proceeding which is
          subject to this indemnification upon becoming aware of it.
        </p>
      </LegalSection>

      <LegalSection number={4} title="Term and Termination">
        <p>
          4.1. These T&amp;Cs shall remain in full force and effect while you use the App. Without
          limiting any other provision of these T&amp;Cs, we reserve the right to, in our sole
          discretion and without notice or liability, deny access to and use of the App (including
          blocking certain IP addresses), to any person for any reason or no reason, including
          without limitation for breach of any representation, warranty, or covenant contained in
          these T&amp;Cs or of any applicable law or regulation. We may terminate your use or
          participation in the App at any time, without warning, in our sole discretion.
        </p>
        <p>
          4.2. You reserve the right to stop or discontinue using the App and any services
          available thereon, at any time by signing out or ceasing to use the App.
        </p>
      </LegalSection>

      <LegalSection number={5} title="Intellectual Property Rights">
        <p>
          5.1. Unless otherwise indicated, the App is our proprietary property and all source
          codes, databases, functionality, software, website designs, audio, video, text,
          photographs, graphics on the App (collectively, the &ldquo;Content&rdquo;) and the
          trademarks, service marks, and logos contained therein (the &ldquo;Marks&rdquo;) are
          owned and controlled by Suretree or licensed to it, and are protected by copyright and
          trademark laws and various other intellectual property rights in Nigeria, foreign
          jurisdictions, and international conventions. The Content and the Marks are provided on
          the App &ldquo;AS IS&rdquo; for your information and personal use only. Except as
          expressly provided in these T&amp;Cs, no part of the App and no Content or Marks may be
          copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed,
          encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for
          any commercial purpose whatsoever, without our express prior written permission.
        </p>
        <p>
          5.2. Provided that you are eligible to use the App, you are granted a limited license to
          access and use the App and to download or print a copy of any portion of the Content to
          which you have properly gained access solely for your personal, non-commercial use. We
          reserve all rights not expressly granted to you in and to the App, Content and the Marks.
        </p>
      </LegalSection>

      <LegalSection number={6} title="User Representations">
        <p>6.1. By using the App, you represent and warrant that:</p>
        <LegalList
          items={[
            "all registration information you submit will be true, accurate, current, and complete;",
            "you will maintain the accuracy of such information and promptly update such registration information as necessary;",
            "you have the legal capacity and you agree to comply with these Terms and Conditions;",
            "you are not under the age of 18;",
            "you will not access the App through automated or non-human means, whether through a bot, script or otherwise;",
            "you will not use the App for any illegal or unauthorized purpose;",
            "your use of the App will not violate any applicable law or regulation and;",
            "Be willing to use this App in accordance with this Agreement.",
          ]}
        />
        <p>
          6.2. If you provide any information that is untrue, inaccurate, not current, or
          incomplete, we have the right to suspend or terminate your account and refuse any and all
          current or future use of the App (or any portion thereof).
        </p>
      </LegalSection>

      <LegalSection number={7} title="User Registration">
        <p>
          7.1. You may be required to register with us. You agree to keep your password
          confidential and will be responsible for all use of your account and password. We reserve
          the right to remove, reclaim, or change a username you select if we determine, in our
          sole discretion, that such username is inappropriate, obscene, or otherwise
          objectionable.
        </p>
      </LegalSection>

      <LegalSection number={8} title="Access to The App">
        <p>
          8.1. Upon registration on the App, the User will be granted access to the App. You will
          then be able to use the App subject to these Terms and Conditions, the End-User Privacy
          Policy, End-User Agreement and any other terms and conditions you have agreed to. Please
          ensure you have full knowledge of these terms and conditions.
        </p>
        <LegalSubsection title="8.2 User Obligations">
          <p>You agree that you will NOT use the App to:</p>
          <LegalList
            items={[
              "upload, download, post, email, transmit, store or otherwise make available any Content that is unlawful, harassing, threatening, harmful, tortious, defamatory, libelous, abusive, violent, obscene, vulgar, invasive of another's privacy, hateful, racially or ethnically offensive, or otherwise illegal;",
              "stalk, harass, threaten, or harm another;",
              "pretend to be anyone, or any entity you are not — you may not impersonate or misrepresent yourself as another person, entity, another User, Suretree's employee, or otherwise misrepresent your affiliation with a person or entity. Suretree reserves the right to reject or block any ID or e-mail address which could be deemed to be an impersonation or misrepresentation of your identity, or a misappropriation of another person's name or identity);",
              "engage in any copyright infringement or other intellectual property infringement or disclose any trade secret or confidential information in violation of a confidentiality, employment, or nondisclosure agreement;",
              "upload, post, email, transmit, store or otherwise make available any material that contains viruses or any other computer code, files or programs designed to harm, interfere or limit the normal operation of the Systems (or any part thereof), or any other computer software or hardware;",
              "plan or engage in any illegal activity; and/or gather and store personal information on any other Users of the Systems to be used in connection with any of the foregoing prohibited activities.",
            ]}
          />
        </LegalSubsection>
      </LegalSection>

      <LegalSection number={9} title="Information and Data">
        <p>
          9.1. Nothing in this Agreement shall oblige you to disclose any information to Suretree
          if it is of the view that to do so would be a breach of the Data Protection Regulations.
        </p>
        <p>
          9.2. In fulfillment of its obligations above, Suretreewill have in place and will
          maintain at all times the Data Protection Regulations which will deal comprehensively
          with:
        </p>
        <LegalList
          items={[
            "The protection of the confidentiality, integrity and security of all and any information supplied to Suretree by you;",
            "The audit procedures in place to deal with the requirements of data protection regulations;",
            "The reliability and training of staff to ensure awareness of (and compliance with) their obligations;",
            "Any other measures and procedures to ensure that Suretree's obligations under the above clauses are met.",
          ]}
        />
      </LegalSection>

      <LegalSection number={10} title="Legal Principles">
        <p>
          10.1. You agree that these Terms are not intended to confer and do not confer any rights
          or remedies upon any person other than you, as a visitor or User of our App.
        </p>
        <p>
          10.2. If any part of the Terms is held invalid or unenforceable, that portion shall be
          construed in a manner consistent with applicable law to reflect, as nearly as possible,
          the original intentions of the parties, and the remaining portions shall remain in full
          force and effect. Suretree&rsquo;s failure to enforce any right or provisions in the
          Terms will not constitute a waiver of such provision, or any other provision of the
          Terms.
        </p>
      </LegalSection>

      <LegalSection number={11} title="No Ownership">
        <p>
          Nothing in these terms shall be construed to convey to you any interest, title, or
          license in any password, email address, domain name, or similar resource used by you in
          connection with the App, its systems or Software. End-User shall maintain their ownership
          of their account passwords, credentials or secret keys.
        </p>
      </LegalSection>

      <LegalSection number={12} title="Our Privacy Policy">
        <p>
          12.1. You understand that by using the App, you consent and agree to the collection and
          use of certain information about you and your use of the App in accordance with our
          Privacy Policy. You further consent and agree that we may collect, use, transmit, process
          and maintain information related to your Account, and any devices or computers registered
          thereunder, for purposes of providing the Systems, and any features therein, to you.
          Information collected by us when you use the Systems may also include technical or
          diagnostic information related to your use that may be used by us to support, improve and
          enhance our App or other services. For more information please read the relevant Privacy
          Policies available{" "}
          <a className="text-[#6b21d4] underline" href="/privacy-policy">
            here
          </a>
        </p>
      </LegalSection>

      <LegalSection number={13} title="Modification of Agreement">
        <p>
          13.1. We reserve the right to modify and make changes to these terms at any time and your
          continued use of this application will signify your acceptance of any adjustment to these
          terms. If a revision is material, we shall provide notice in a reasonable time, prior to
          any new terms taking effect, by delivering the revisions to the email you have provided.
          You are therefore advised to read this Agreement on a regular basis.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
