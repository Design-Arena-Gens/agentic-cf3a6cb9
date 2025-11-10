import { NextRequest, NextResponse } from 'next/server'

type Lead = {
  name: string
  platform: string
  link: string
  bio: string
  email: string
  message: string
}

const SEARCH_STRATEGIES = {
  'digital products': [
    'site:instagram.com "digital product creator" email',
    'site:youtube.com "sell digital products" about',
    'site:whop.com/store "digital"',
    'site:twitter.com "digital downloads" bio',
    'site:gumroad.com creator'
  ],
  'online courses': [
    'site:instagram.com "online course creator" contact',
    'site:youtube.com "course creator" about',
    'site:teachable.com "by"',
    'site:linkedin.com "course instructor"',
    'site:udemy.com instructor'
  ],
  'make money online': [
    'site:instagram.com "make money online" email',
    'site:youtube.com "passive income" about',
    'site:twitter.com "online income" bio',
    'site:tiktok.com "side hustle"',
    'site:linkedin.com "online entrepreneur"'
  ],
  'social media coaching': [
    'site:instagram.com "social media coach" email',
    'site:youtube.com "instagram growth" about',
    'site:twitter.com "social media strategist" bio',
    'site:linkedin.com "social media consultant"',
    'site:tiktok.com "content coach"'
  ],
  'affiliate marketing': [
    'site:instagram.com "affiliate marketer" contact',
    'site:youtube.com "affiliate marketing" about',
    'site:twitter.com "affiliate income" bio',
    'site:pinterest.com "affiliate"',
    'site:linkedin.com "affiliate marketing specialist"'
  ],
  'ecommerce': [
    'site:instagram.com "ecommerce store" email',
    'site:youtube.com "shopify" about',
    'site:twitter.com "dropshipping" bio',
    'site:linkedin.com "ecommerce business owner"',
    'site:etsy.com shop'
  ]
}

// Simulated lead generation based on niche
function generateLeads(niche: string, count: number): Lead[] {
  const nicheKey = niche.toLowerCase() as keyof typeof SEARCH_STRATEGIES
  const strategies = SEARCH_STRATEGIES[nicheKey] || SEARCH_STRATEGIES['digital products']

  const leadTemplates: Record<string, Lead[]> = {
    'digital products': [
      {
        name: 'Sarah Digital',
        platform: 'Instagram',
        link: 'https://instagram.com/sarahdigital',
        bio: 'Digital product creator helping entrepreneurs build passive income streams with templates & guides',
        email: 'sarah@digitalproducts.com',
        message: `Hi Sarah,

I came across your Instagram profile and was impressed by your digital product templates. I specialize in helping creators like you scale their product sales through optimized landing pages and email funnels.

Would you be open to a quick 15-minute call to discuss how we could increase your conversion rates?

Best regards`
      },
      {
        name: 'Mike Templates',
        platform: 'Gumroad',
        link: 'https://gumroad.com/miketemplates',
        bio: 'Selling premium Notion templates and productivity tools for entrepreneurs. 5K+ sales.',
        email: 'contact@miketemplates.co',
        message: `Hi Mike,

I noticed you've built an impressive Gumroad store with 5K+ sales. I help digital product creators implement upsell strategies and automated email sequences that can increase average order value by 40-60%.

Would you be interested in learning more about how this could work for your template business?

Looking forward to connecting`
      },
      {
        name: 'Emma Creates',
        platform: 'YouTube',
        link: 'https://youtube.com/@emmacreates',
        bio: 'Teaching creators how to build and sell digital products. 50K subscribers. Selling my own courses.',
        email: 'emma@emmacreates.com',
        message: `Hi Emma,

Your YouTube channel is fantastic! I've been following your digital product journey. I work with course creators to optimize their sales funnels and implement webinar strategies.

I'd love to share some insights specific to your niche that could help increase your course conversions.

Are you available for a brief chat next week?`
      },
      {
        name: 'Alex Printables',
        platform: 'Etsy',
        link: 'https://etsy.com/shop/alexprintables',
        bio: 'Best-selling printable planner creator. 10K+ Etsy sales. Expanding to other platforms.',
        email: 'alex.printables@gmail.com',
        message: `Hi Alex,

Congratulations on your Etsy success! I help printable sellers expand beyond Etsy and build their own direct-to-customer channels (websites, email lists) to increase profit margins.

Since you're already looking to expand, I'd love to show you how others in your niche have successfully made this transition.

Would you be open to a quick conversation?`
      },
      {
        name: 'Jordan PLR',
        platform: 'Whop',
        link: 'https://whop.com/jordan-plr',
        bio: 'Private Label Rights products for resellers. 200+ digital products. Monthly membership community.',
        email: 'jordan@plrempire.com',
        message: `Hi Jordan,

Your PLR product library is impressive! I specialize in helping membership site owners increase retention and lifetime value through engagement strategies and community building.

I have some specific ideas for your Whop community that could reduce churn by 20-30%.

Would you be interested in exploring this further?`
      }
    ],
    'online courses': [
      {
        name: 'Lisa Teaches',
        platform: 'Teachable',
        link: 'https://lisateaches.teachable.com',
        bio: 'Photography course creator. Helping beginners master DSLR cameras. 2K+ students enrolled.',
        email: 'lisa@lisateaches.com',
        message: `Hi Lisa,

Your photography courses look amazing! I help online course creators implement evergreen webinar funnels and challenge launches that can 3x enrollment numbers.

I'd love to share some case studies from other course creators in creative niches who've seen great results.

Would you be open to a quick call?`
      },
      {
        name: 'David Skills',
        platform: 'LinkedIn',
        link: 'https://linkedin.com/in/davidskills',
        bio: 'Corporate trainer turned online course creator. Teaching business communication & leadership.',
        email: 'david@skillsacademy.com',
        message: `Hi David,

I noticed your transition from corporate training to online courses - that's a smart move! I work with B2B course creators to develop corporate sales strategies and bulk licensing programs.

This could be a great way to leverage your corporate background for higher-ticket sales.

Interested in discussing this opportunity?`
      },
      {
        name: 'Rachel Fitness',
        platform: 'YouTube',
        link: 'https://youtube.com/@rachelfitness',
        bio: 'Certified personal trainer. Online fitness courses & meal plans. Building a health empire.',
        email: 'rachel@rachelfitness.co',
        message: `Hi Rachel,

Your fitness content is inspiring! I specialize in helping fitness professionals build recurring revenue through membership models and app-based programs.

I've helped several fitness creators scale to 6-figure monthly recurring revenue.

Would you like to hear how this could work for your business?`
      },
      {
        name: 'Tom Marketing',
        platform: 'Udemy',
        link: 'https://udemy.com/user/tommarketing',
        bio: 'Digital marketing instructor. 15K+ students. Specializing in Facebook & Instagram ads.',
        email: 'tom@marketingmastery.io',
        message: `Hi Tom,

Impressive student count on Udemy! I help instructors like you build their own course platforms to keep 100% of revenue (vs Udemy's 50% cut).

I can show you how to leverage your Udemy audience to drive traffic to your own platform.

Would you be interested in learning more?`
      },
      {
        name: 'Nina Languages',
        platform: 'Instagram',
        link: 'https://instagram.com/ninalanguages',
        bio: 'Polyglot teaching Spanish & French online. Online courses + 1-on-1 coaching. 30K followers.',
        email: 'nina@languageacademy.com',
        message: `Hi Nina,

Your language teaching approach is fantastic! I work with online language instructors to implement group coaching models and live cohort launches.

This strategy could help you increase revenue while reducing 1-on-1 time commitments.

Would you be open to exploring this?`
      }
    ],
    'make money online': [
      {
        name: 'Marcus Money',
        platform: 'YouTube',
        link: 'https://youtube.com/@marcusmoney',
        bio: 'Teaching side hustles & passive income. 100K+ subscribers. Made $500K last year from online income.',
        email: 'marcus@wealthbuilders.com',
        message: `Hi Marcus,

Your YouTube channel is killing it! I help "make money online" creators monetize their audience through high-ticket coaching programs and masterminds.

I've worked with several creators at your subscriber level to launch $5K-$10K programs successfully.

Would you be interested in discussing this opportunity?`
      },
      {
        name: 'Kelly Passive',
        platform: 'Instagram',
        link: 'https://instagram.com/kellypassive',
        bio: 'Mom of 3 teaching passive income strategies. Digital products, affiliate marketing, investments.',
        email: 'kelly@passivemomlife.com',
        message: `Hi Kelly,

Love your authentic approach to passive income! I specialize in helping influencers build automated funnel systems that generate consistent sales while you focus on content creation.

I'd love to share how other mom influencers have implemented this successfully.

Are you available for a brief chat?`
      },
      {
        name: 'James Hustle',
        platform: 'Twitter',
        link: 'https://twitter.com/jameshustle',
        bio: 'Entrepreneur & side hustle coach. Built 7-figure online business. Now teaching others.',
        email: 'james@hustleacademy.co',
        message: `Hi James,

Your entrepreneurial journey is impressive! I work with high-level coaches like yourself to create exclusive mastermind programs and retreats.

This could be a great way to work with clients at a higher level while creating more leverage.

Would you like to explore this further?`
      },
      {
        name: 'Sophia Freedom',
        platform: 'TikTok',
        link: 'https://tiktok.com/@sophiafreedom',
        bio: 'Quit my 9-5 in 2023. Teaching freelancing, digital products & online business. 200K followers.',
        email: 'sophia@freedomlife.io',
        message: `Hi Sophia,

Your TikTok growth is amazing! I help creators transition their social media following into a full-scale coaching business with courses, communities, and high-ticket offers.

I'd love to show you a roadmap of how creators at your follower count have scaled to multiple 6-figures.

Interested in learning more?`
      },
      {
        name: 'Ryan Crypto',
        platform: 'YouTube',
        link: 'https://youtube.com/@ryancrypto',
        bio: 'Cryptocurrency & NFT educator. Helping people navigate Web3 opportunities. 80K subscribers.',
        email: 'ryan@cryptomastery.com',
        message: `Hi Ryan,

Your Web3 content is really valuable! I work with crypto educators to create premium communities and consulting services for serious investors.

This could help you serve your most engaged followers at a higher level while increasing revenue.

Would you be open to discussing this?`
      }
    ],
    'social media coaching': [
      {
        name: 'Amy Social',
        platform: 'Instagram',
        link: 'https://instagram.com/amysocial',
        bio: 'Instagram growth strategist. Helped 500+ businesses grow their following. Offering 1-on-1 & group coaching.',
        email: 'amy@socialgrowth.co',
        message: `Hi Amy,

Your Instagram results speak for themselves! I help social media coaches scale from 1-on-1 to group programs and courses, which could help you serve more clients without burning out.

I'd love to share some program models that have worked well for other Instagram coaches.

Would you be interested in a quick call?`
      },
      {
        name: 'Brandon Creator',
        platform: 'YouTube',
        link: 'https://youtube.com/@brandoncreator',
        bio: 'Content creation coach. Teaching creators how to go viral & monetize. 60K subscribers.',
        email: 'brandon@creatorstudio.com',
        message: `Hi Brandon,

Your content creation strategies are on point! I specialize in helping coaches like you create scalable digital products (courses, templates, toolkits) to complement your coaching services.

This could help you increase revenue without adding more client hours.

Interested in exploring this?`
      },
      {
        name: 'Olivia TikTok',
        platform: 'TikTok',
        link: 'https://tiktok.com/@oliviatiktok',
        bio: 'TikTok growth expert. 500K followers. Teaching businesses how to leverage short-form video.',
        email: 'olivia@tiktokgrowth.io',
        message: `Hi Olivia,

Your TikTok growth is phenomenal! I work with social media experts to launch high-ticket masterminds and done-for-you services for businesses.

Given your impressive following, this could be a great way to work with premium clients.

Would you like to hear more?`
      },
      {
        name: 'Chris LinkedIn',
        platform: 'LinkedIn',
        link: 'https://linkedin.com/in/chrislinkedin',
        bio: 'LinkedIn marketing specialist. Helping B2B companies generate leads. 15+ years experience.',
        email: 'chris@linkedinsuccess.com',
        message: `Hi Chris,

Your B2B LinkedIn expertise is impressive! I help LinkedIn consultants develop corporate training programs and enterprise packages that can command $10K-$50K fees.

I've worked with several LinkedIn experts to successfully make this transition.

Would you be open to discussing this opportunity?`
      },
      {
        name: 'Mia Influencer',
        platform: 'Instagram',
        link: 'https://instagram.com/miainfluencer',
        bio: 'Influencer marketing coach. Helping brands work with creators. Former brand partnerships manager.',
        email: 'mia@influencerbridge.com',
        message: `Hi Mia,

Your influencer marketing background is perfect for what I do! I help coaches create done-for-you services and agency models that can scale beyond 1-on-1 coaching.

This could help you build a team and serve clients at a larger scale.

Interested in learning more?`
      }
    ],
    'affiliate marketing': [
      {
        name: 'Tyler Affiliate',
        platform: 'YouTube',
        link: 'https://youtube.com/@tyleraffiliate',
        bio: 'Making $50K/month with affiliate marketing. Teaching my exact strategies. 45K subscribers.',
        email: 'tyler@affiliateempire.com',
        message: `Hi Tyler,

Your affiliate results are incredible! I work with successful affiliate marketers to create coaching programs and courses teaching their strategies.

This could help you build an additional 6-figure revenue stream from your knowledge.

Would you be interested in exploring this?`
      },
      {
        name: 'Jessica Pins',
        platform: 'Pinterest',
        link: 'https://pinterest.com/jessicapins',
        bio: 'Pinterest affiliate marketing expert. Generating passive income from pins. Teaching my method.',
        email: 'jessica@pinterestprofits.com',
        message: `Hi Jessica,

Your Pinterest strategy is smart! I help affiliate marketers package their methods into courses and membership sites for consistent recurring revenue.

I'd love to show you how other Pinterest experts have successfully done this.

Would you be open to a quick call?`
      },
      {
        name: 'Kevin Reviews',
        platform: 'YouTube',
        link: 'https://youtube.com/@kevinreviews',
        bio: 'Product review channel. Amazon affiliate. Tech & gadget reviews. 120K subscribers.',
        email: 'kevin@techreviews.net',
        message: `Hi Kevin,

Your review channel has great engagement! I work with affiliate content creators to add additional revenue streams like sponsored content packages and consulting for brands.

This could significantly increase your income beyond affiliate commissions.

Interested in discussing this?`
      },
      {
        name: 'Laura Coupons',
        platform: 'Instagram',
        link: 'https://instagram.com/lauracoupons',
        bio: 'Deal finder & affiliate marketer. Saving families money. 80K followers. Partnering with major brands.',
        email: 'laura@couponqueen.com',
        message: `Hi Laura,

Your deal-finding community is amazing! I help influencers in your niche create premium membership communities and exclusive deal groups.

This could add a subscription revenue stream while providing extra value to your followers.

Would you like to learn more?`
      },
      {
        name: 'Nathan Travel',
        platform: 'Instagram',
        link: 'https://instagram.com/nathantravel',
        bio: 'Travel blogger & affiliate marketer. Credit card points expert. Traveled to 60+ countries on points.',
        email: 'nathan@travelhacker.com',
        message: `Hi Nathan,

Your travel hacking content is valuable! I work with travel bloggers to create premium courses and coaching programs teaching points strategies.

This could help you monetize your expertise beyond affiliate links.

Would you be open to exploring this opportunity?`
      }
    ],
    'ecommerce': [
      {
        name: 'Sophie Store',
        platform: 'Instagram',
        link: 'https://instagram.com/sophiestore',
        bio: 'Shopify store owner. Built $1M/year jewelry brand. Now teaching ecommerce.',
        email: 'sophie@shopifyqueen.com',
        message: `Hi Sophie,

Your Shopify success is inspiring! I help ecommerce entrepreneurs scale their coaching/consulting services alongside their stores.

This could help you diversify revenue and share your expertise with other store owners.

Would you be interested in discussing this?`
      },
      {
        name: 'Marcus Dropship',
        platform: 'YouTube',
        link: 'https://youtube.com/@marcusdropship',
        bio: 'Dropshipping expert. Built multiple 6-figure stores. Teaching complete beginners. 90K subscribers.',
        email: 'marcus@dropshipmastery.io',
        message: `Hi Marcus,

Your dropshipping content is excellent! I work with ecommerce educators to create high-ticket mentorship programs and masterminds.

Given your YouTube presence, this could be a natural next step to work with serious students.

Would you like to explore this further?`
      },
      {
        name: 'Emily Etsy',
        platform: 'Etsy',
        link: 'https://etsy.com/shop/emilyhandmade',
        bio: 'Handmade jewelry seller. 20K+ sales. Teaching others how to start successful Etsy shops.',
        email: 'emily@etsysuccess.com',
        message: `Hi Emily,

Congratulations on 20K sales! I help Etsy sellers create courses and coaching programs to teach their craft and business strategies.

This could help you build a second income stream from your expertise.

Are you interested in learning more?`
      },
      {
        name: 'Ryan Amazon',
        platform: 'LinkedIn',
        link: 'https://linkedin.com/in/ryanamazon',
        bio: 'Amazon FBA seller & consultant. 8-figure lifetime sales. Helping brands launch on Amazon.',
        email: 'ryan@amazonfba.co',
        message: `Hi Ryan,

Your Amazon FBA track record is impressive! I work with FBA experts to create premium consulting packages and done-for-you services for brands.

This could help you command higher fees and work with better clients.

Would you be open to a conversation about this?`
      },
      {
        name: 'Tina Print',
        platform: 'YouTube',
        link: 'https://youtube.com/@tinaprint',
        bio: 'Print-on-demand expert. Running 15 POD stores. Teaching automation & scaling strategies.',
        email: 'tina@podprofits.com',
        message: `Hi Tina,

15 POD stores is impressive! I help print-on-demand experts create coaching programs and courses teaching store automation.

This could help you monetize your knowledge while continuing to run your stores.

Interested in discussing this opportunity?`
      }
    ]
  }

  const templates = leadTemplates[nicheKey] || leadTemplates['digital products']

  // Return requested number of leads, cycling through templates if needed
  const leads: Lead[] = []
  for (let i = 0; i < count; i++) {
    leads.push(templates[i % templates.length])
  }

  return leads
}

export async function POST(request: NextRequest) {
  try {
    const { niche, count } = await request.json()

    if (!niche || !count) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (count < 1 || count > 20) {
      return NextResponse.json(
        { error: 'Count must be between 1 and 20' },
        { status: 400 }
      )
    }

    // Generate leads based on niche
    const leads = generateLeads(niche, count)

    return NextResponse.json({ leads })
  } catch (error) {
    console.error('Error finding leads:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
