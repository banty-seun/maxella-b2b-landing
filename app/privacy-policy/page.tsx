import LegalShell, { LegalSection, LegalList } from "../components/LegalShell";

export const metadata = {
  title: "Privacy Policy — Maxella",
  description: "Maxella Privacy Policy. Effective Date: 30 October 2025.",
};

const lorem1 =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.";

const lorem2 =
  "Curabitur tempor quis eros tempus lacinia. Nam bibendum pellentesque quam a convallis. Sed ut vulputate nisi. Integer in felis sed leo vestibulum venenatis. Suspendisse quis arcu sem. Aenean feugiat ex eu vestibulum vestibulum. Morbi a eleifend magna. Nam metus lacus, porttitor eu mauris a, blandit ultrices nibh. Mauris sit amet magna non ligula vestibulum eleifend. Nulla varius volutpat turpis sed lacinia. Nam eget mi in purus lobortis eleifend. Sed nec ante dictum sem condimentum ullamcorper quis venenatis nisi. Proin vitae facilisis nisi, ac posuere leo.";

const placeholderSection = (
  <>
    <p>{lorem1}</p>
    <p>{lorem2}</p>
  </>
);

export default function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" effectiveDate="Effective Date: 30 October 2025">
      <LegalSection number={1} title="Introduction">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={2} title="Collection of Information">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={3} title="Use of Personal Data">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={4} title="Disclosure of Information">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={5} title="Security">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={6} title="How Long We Keep Your Personal Data">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={7} title="Where We Store Your Personal Data">
        {placeholderSection}
      </LegalSection>

      <LegalSection number={8} title="Your Rights As A Data Subject">
        <p>
          The law gives you certain rights in respect to your Personal Data Suretree Connect Limited
          holds about you. Below is a highlight of some of those rights. At any point while we are
          in possession of or processing your Personal Data, you, the Data Subject has the
          following rights:
        </p>
        <LegalList
          ordered
          items={[
            <>
              <strong className="font-semibold">RIGHT OF ACCESS:</strong> You have the right to
              request a copy of the information that we hold about you. We will respond to your
              access request within one-month of receiving your request. Where we are not able to
              provide this personal data to you within the One-Month timeline provided by law, we
              will communicate same to you, and may request an additional time within which we will
              provide the information to you. Your Personal Data shall be provided to you in a
              structured, commonly used and machine-readable format.
            </>,
            <>
              <strong className="font-semibold">RIGHT TO RECTIFY:</strong> You have the right to
              correct the Personal Data we hold about you that is inaccurate.
            </>,
            <>
              <strong className="font-semibold">RIGHT TO BE FORGOTTEN:</strong> In certain
              circumstances you may ask for the data we hold about you to be erased from our
              record.
            </>,
            <>
              <strong className="font-semibold">RIGHT TO RESTRICT PROCESSING:</strong> Where certain
              conditions apply, you have a right to restrict processing of your Personal Data.
            </>,
            <>
              <strong className="font-semibold">RIGHT TO PORTABILITY:</strong> You have the right
              to have your Personal Data transferred to another organisation.
            </>,
            <>
              <strong className="font-semibold">RIGHT TO OBJECT:</strong> You have the right to
              object to the Processing of Personal Data.
            </>,
          ]}
        />
        <p>
          If you wish to exercise your rights, you may contact our Data Protection Officer at{" "}
          <a className="text-[#6b21d4] underline" href="mailto:dpo@suretree.com">
            dpo@suretree.com
          </a>
        </p>
      </LegalSection>

      <LegalSection number={9} title="Breach/Privacy Violation">
        <p>
          In the event of a breach of security leading to the accidental or unlawful destruction,
          loss, alteration, unauthorized disclosure of, or access to Personal Data, Suretree Connect
          shall within 72 (Seventy-Two) hours of having knowledge of such breach report the details
          of the breach to Nigeria Data Protection Commission (NDPC).
        </p>
        <p>
          Where we ascertain that such breach is detrimental to your rights and freedoms in
          relation to your Personal Data, we shall within 7 (Seven) days of having knowledge of the
          occurrence of such breach take steps to inform you of the breach incident, the risk to
          your rights and freedoms resulting from such breach and any course of action to remedy
          said breach.
        </p>
      </LegalSection>

      <LegalSection number={10} title="Questions or Concerns">
        <p>
          If you have any questions or concerns about this Privacy Policy or would like to contact
          us for any reason, you can contact us{" "}
          <a className="text-[#6b21d4] underline" href="mailto:dpo@suretree.com">
            dpo@suretree.com
          </a>
        </p>
      </LegalSection>
    </LegalShell>
  );
}
