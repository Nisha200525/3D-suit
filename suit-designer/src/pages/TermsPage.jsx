import React from 'react'

const sections = [
  {
    heading: 'Who we are:',
    text: `3D Suit Designer is an online service that allows users to create their own style of suit colour combinations. The term 3D Suit Designer, we, our, us refers to 3D Suit Designer which is incorporated under the laws of the Republic of Ireland, with a registered address at Lacka Cross, Ballyboomund, Mallow, Co. Cork.\n\nWe at 3D Suit Designer respect your privacy and are committed to protecting it through our compliance in this privacy policy. Please read this policy carefully before using the site to fully understand our policies and practices regarding your information and how we treat it.`,
  },
  {
    heading: 'How to contact us:',
    text: `If you have any questions or want to contact us about our privacy practices and your cookie concerns, please contact us via email at 3DSuitDesigner@gmail.com`,
  },
  {
    heading: 'Cookie Usage:',
    text: `Cookies are small text files that are stored on user devices. Whilst most cookies improve the experience of users, some cookies can be used to gather data which may contain personal information or behaviours of individuals. Some cookies are essential to the functionality of the site and are the only cookies that may not be blocked out of necessity. Some portions of the site may not function as intended if you choose to refuse cookies. For more information about our cookies and how we use them, please refer to our Privacy Policy.`,
  },
  {
    heading: 'Children under 16:',
    text: `3D Suit Designer is committed to protecting the privacy of children who use our site or application. We do not knowingly collect or solicit personal data about or direct or target interest-based advertising to anyone under the age of 16 or other applicable age in your jurisdiction (if different than 16) or knowingly allow such persons to use or access Digital Services. You also confirm that you are either at least 16 years old or, if you are younger than 16, that you have the permission of your parent, or legal guardian, who will take responsibility for your compliance with this Privacy Policy.`,
  },
  {
    heading: 'Social Media Platforms:',
    text: `If you interact with social media widgets, or share Materials using social media share buttons, Social Media Platforms may collect information about you. 3D Suit Designer does not control this sharing and is not responsible for the privacy practices of Social Media Platforms with which you engage.`,
  },
  {
    heading: 'Donations:',
    text: `Payment information for donations made through Digital Services (e.g. payment card number, expiration date and billing information) as necessary to facilitate donations. Such information is directed to our third-party payment processors. Your credit card, debit card information, or payment information, will be processed by PayPal, which will treat and safeguard your data with total security and with the exclusive purpose of processing the donations with 3D Suit Designer. Please consult PayPal Privacy Statement here: PayPal Privacy Statement`,
  },
  {
    heading: 'Third-Party Links:',
    text: `3D Suit Designer may contain links to websites that are not operated under our control. By clicking on a third party link, you will be directed to that third party's site. We are not responsible for the privacy practices of any non 3D Suit Designer operated websites, mobile apps or other services or channels, and we strongly advise you to read privacy policies of these subsequent sites.`,
  },
  {
    heading: 'Changes to Privacy Policy:',
    text: `From time to time, we may introduce changes to our Privacy Policy to reflect current privacy practices. We will not reduce your rights under this Privacy Policy without your explicit consent. We will post any changes to this Privacy Policy on this exact page with a prominent notice and an updated date of the last amendment at the top of this policy. This policy should be periodically reviewed to maintain your rights and keep informed on how we protect the information of our users.`,
  },
]

export default function TermsPage() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      background: '#c8d0d8', position: 'relative',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      padding: '40px 20px',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.10) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}/>

      <div style={{
        position: 'relative', zIndex: 1,
        background: '#fff', borderRadius: '16px',
        padding: '44px 52px', maxWidth: '560px', width: '100%',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
      }}>
        <h1 style={{
          fontFamily: 'Raleway, sans-serif', fontSize: '1.3rem',
          fontWeight: '700', color: '#1a1a2e',
          letterSpacing: '0.15em', marginBottom: '24px', textAlign: 'center',
        }}>TERMS & CONDITIONS</h1>

        {sections.map((s, i) => (
          <div key={i} style={{ marginBottom: '16px' }}>
            <p style={{ fontWeight: '700', fontSize: '0.83rem', color: '#1a1a2e', marginBottom: '4px', fontFamily: 'Raleway, sans-serif' }}>{s.heading}</p>
            {s.text.split('\n\n').map((para, j) => (
              <p key={j} style={{ color: '#555', fontSize: '0.80rem', lineHeight: 1.75, marginBottom: j < s.text.split('\n\n').length - 1 ? '8px' : '0' }}>{para}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
