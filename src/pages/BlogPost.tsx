import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const blogContent: Record<string, {
  title: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: React.ReactNode;
}> = {
  "early-spring-feeding-lawn-care": {
    title: "Early Spring Feeding: The Foundation for a Healthy, Vibrant Lawn",
    date: "January 2, 2026",
    readTime: "10 min read",
    category: "Lawn Care",
    image: "/blog-spring-feeding-header.jpg",
    content: (
      <>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          The moment winter begins to release its grip, your lawn starts its journey back to life. This critical transition period is when proper early spring feeding makes all the difference between a lawn that merely survives and one that truly thrives. As your local lawn care experts, we understand the science behind spring lawn fertilizer application and its lasting impact on your turf's health.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Why Early Spring Feeding Matters for Your Lawn</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          After months of dormancy, your lawn emerges from winter in a vulnerable state. The root system has depleted much of its stored energy, and the grass needs proper nutrition to recover and prepare for the growing season ahead. Early spring feeding provides essential nutrients that:
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Strengthen Root Development</h3>
            <p className="text-slate-600">
              A strong root system is the foundation of a healthy lawn. Early spring feeding encourages deep root growth that helps your lawn access water and nutrients throughout the season, making it more drought-resistant and resilient.
            </p>
          </div>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Promote Dense, Healthy Growth</h3>
            <p className="text-slate-600">
              Proper nutrition in spring stimulates thick grass growth that naturally crowds out weeds. A dense lawn not only looks better but requires less maintenance and fewer interventions throughout the year.
            </p>
          </div>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Restore Vibrant Color</h3>
            <p className="text-slate-600">
              Winter takes its toll on lawn color. The right nutrients help restore that rich, green color that signals a healthy, well-maintained property. This curb appeal boost is often visible within weeks of proper feeding.
            </p>
          </div>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Build Disease Resistance</h3>
            <p className="text-slate-600">
              A well-nourished lawn is better equipped to resist common lawn diseases and pest problems. Early spring feeding strengthens your lawn's natural defenses, reducing the need for treatments later in the season.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">When to Apply Spring Lawn Fertilizer: Timing Matters</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          According to Michigan State University Extension, the timing of your spring lawn fertilizer application is critical for optimal results. Many homeowners make the mistake of fertilizing too early, which can actually harm your lawn's long-term health.
        </p>

        <div className="bg-slate-100 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 italic">
            "Research at Michigan State University has shown that applying nitrogen fertilizer in early spring stimulates shoot growth at the expense of root growth. Early spring applications that contain high amounts of quick-release nitrogen can actually weaken your lawn instead of making it stronger."
          </p>
          <p className="text-slate-500 mt-2 text-sm">— Michigan State University Extension</p>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">The Ideal Timing Window</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The best time for early spring feeding is when your lawn has fully broken dormancy and begun active growth—typically when soil temperatures consistently reach 55 degrees Fahrenheit. This usually occurs:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Northern regions:</strong> Late April to early May</li>
          <li><strong>Central regions:</strong> Mid-March to early April</li>
          <li><strong>Southern regions:</strong> Late February to mid-March</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          A good visual indicator is when you've mowed your lawn 2-3 times in the season. By this point, your grass is actively growing and can effectively utilize the nutrients you apply.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Recommended Spring Lawn Fertilizer: Quality Matters</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Not all spring fertilizers are created equal. The best results come from using properly formulated products that match your lawn's specific needs. When fertilizing lawn in the spring, the nutrient ratio and release mechanism make a significant difference in outcomes.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Understanding Fertilizer Numbers</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Fertilizer labels display three numbers (like 24-0-10) representing the percentage of nitrogen (N), phosphorus (P), and potassium (K). For early spring feeding, look for:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Moderate nitrogen (18-24%):</strong> Supports healthy green growth without excessive top growth</li>
          <li><strong>Low or zero phosphorus:</strong> Most established lawns have adequate phosphorus levels</li>
          <li><strong>Potassium (8-12%):</strong> Promotes root development and stress tolerance</li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Slow-Release vs. Quick-Release Formulations</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Professional lawn care services prefer slow-release nitrogen fertilizers for spring applications. Here's why:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Steady nutrient delivery:</strong> Feeds your lawn consistently over 8-12 weeks</li>
          <li><strong>Reduced burn risk:</strong> Won't damage grass even in warmer weather</li>
          <li><strong>Better root development:</strong> Encourages roots to grow deeper seeking nutrients</li>
          <li><strong>Environmental protection:</strong> Less runoff into waterways</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Professional Application Techniques for Optimal Results</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          How you apply spring fertilizer is just as important as what you apply. Professional application ensures even coverage, proper rate, and minimal environmental impact—all factors that significantly affect your results when fertilizing lawn in the spring.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Calibrated Equipment</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Professional spreaders are calibrated to deliver the exact amount of product needed. Over-application wastes money and can damage your lawn, while under-application produces disappointing results. Our technicians verify spreader settings before every application.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Overlapping Pattern Application</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          We use a systematic overlapping pattern that ensures uniform coverage across your entire lawn. This technique eliminates the striping and patchy growth that often results from DIY applications.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Edge Treatment</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Special attention to edges prevents fertilizer from reaching sidewalks, driveways, and flower beds where it doesn't belong. This protects your hardscapes from staining and keeps nutrients where your lawn can use them.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Weather Considerations</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Professional timing considers weather forecasts. We apply fertilizer when rain is expected within 24-48 hours for natural watering-in, but avoid application before heavy storms that could cause runoff.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Start Your Lawn's Journey to Health with Early Spring Feeding</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The decisions you make about early spring feeding set the foundation for your lawn's health throughout the entire growing season. By providing the right nutrients at the right time, you're investing in a thicker, greener, more resilient lawn that will be the envy of your neighborhood.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Our professional lawn care team brings together scientific knowledge, local expertise, and premium products to deliver results that DIY approaches simply can't match. Every lawn we treat receives personalized attention based on its unique conditions and needs.
        </p>

        <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 mt-10">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Give Your Lawn the Best Start This Spring?</h3>
          <p className="text-slate-600 mb-4">
            Let our experts evaluate your lawn and provide personalized recommendations for early spring feeding. Get a free assessment and discover how professional lawn care can transform your property.
          </p>
          <Link 
            to="/#contact" 
            className="inline-flex items-center gap-2 bg-brand-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-brand-700 transition-colors"
          >
            Get Your Free Lawn Assessment
          </Link>
        </div>
      </>
    )
  },
  "digital-marketing-for-landscapers": {
    title: "Digital Marketing for Landscapers: How to Get More Customers Without Wasting Money",
    date: "December 18, 2025",
    readTime: "18 min read",
    category: "Marketing",
    image: "/blog-digital-marketing-header.png",
    content: (
      <>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          If you run a landscaping or lawn care business, you've probably noticed that word of mouth and yard signs only go so far. They work at first, but over time, growth slows, your schedule gets less steady, and revenue levels off. Referrals just aren't enough.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          At this stage, you don't need random marketing ideas. You need a clear, organized system to bring in qualified local leads without wasting money.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          This guide demystifies digital marketing strategies for landscaping companies, highlighting what drives growth versus what may drain resources. As you move from basics to effective, repeatable tactics, you'll learn how to implement proven strategies for improved business results.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Why Digital Marketing Is Different for Landscaping Businesses</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Before exploring tactics, it's important to understand why landscaping marketing differs from most industries. Many landscapers lose money by using e-commerce strategies rather than local service strategies.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">You Serve a Local Area, Not the Whole Internet</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Landscaping is a local service business. Even though marketing happens online, your customers come from a defined service area—not the entire internet. This is where many landscaping companies waste money: running broad ad targeting that reaches people who can't realistically become customers.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For local and regional operators, precise service-area targeting is critical. When we managed Google Ads for Turf Pro's landscaping clients, <strong>nearly 29% of leads came from outside the service area</strong> because campaigns were set to target people interested in the location rather than people physically located within it. These clicks looked legitimate in reports but rarely turned into real jobs.
        </p>
        <p className="text-slate-600 mb-4 leading-relaxed">
          We corrected this by:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Limiting campaigns to a strict service-area radius</li>
          <li>Targeting only users physically located in the area</li>
          <li>Excluding towns and ZIP codes we don't serve</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The result was fewer bad leads and significantly more efficient ad spend.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">What About National Companies Like TruGreen?</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Even national brands still operate locally. Each branch serves a specific territory, schedules local routes, and relies on technician efficiency. The difference is that large companies can afford some inefficiency due to brand recognition, call centers, and larger budgets.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Local landscaping businesses don't have that luxury. Every dollar spent attracting out-of-area leads directly impacts profitability. That's why service-area controls matter far more for independent operators than for national chains.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Search Ads vs. Social Ads</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Google Ads target people actively searching for landscaping services, making location accuracy essential. Facebook and social ads work differently—they create awareness rather than capture immediate demand. While location targeting still matters on social platforms, expectations should be focused on brand recognition and familiarity, not direct lead volume.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          <strong>The takeaway:</strong> National brands can absorb wasted spend. Local landscapers need precision. Tight geo-targeting isn't just a best practice—it's a requirement for sustainable growth.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Seasonality Affects Everything</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Your marketing requirements change throughout the year. Spring focuses on cleanups and new installations; summer, on maintenance; fall, on leaf removal and winterization; and winter, on planning for the upcoming season.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          A "set it and forget it" approach does not work for landscapers. Services, urgency, and customer behavior shift with the seasons, so your marketing must adapt.
        </p>
        <p className="text-slate-600 mb-4 leading-relaxed">
          A simple way to visualize this is with a seasonal content plan:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Spring:</strong> new installs and cleanups</li>
          <li><strong>Summer:</strong> ongoing maintenance</li>
          <li><strong>Fall:</strong> leaf removal and prep work</li>
          <li><strong>Winter:</strong> planning, reminders, and staying top of mind</li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Repeat Customers Are Your Most Valuable Asset</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Landscaping businesses depend on steady, repeat income, not one-time sales. Weekly mowing, seasonal plans, and long-term clients make your business profitable. Focus marketing on retaining customers and building dense routes, not just finding new leads.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          A customer already on your route is far more profitable than one located across town.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          This is where customer lifetime value (LTV) matters.
        </p>
        <div className="bg-slate-100 p-4 rounded-lg my-6">
          <p className="text-slate-700 font-mono text-center">
            LTV = Average Service Value x Services per Year x Customer Lifespan
          </p>
        </div>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For example, if a customer pays $100 a week for 25 weeks, that's $2,500 a year. If they stay with you for three years, their lifetime value is $7,500, and you don't have to spend much more on marketing to keep them.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          In contrast, spending $500 to acquire a single-service customer may yield similar revenue, but results in a much lower profit margin.
        </p>

        <div className="bg-brand-50 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 font-medium">
            <strong>The main takeaway:</strong> Focus your landscaping marketing on keeping your best customers and building concentrated, profitable routes. Aim for a few local high-quality leads rather than a high volume of lower-quality ones.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">The Core Digital Marketing Channels That Drive Landscaping Leads</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Landscaping businesses do not achieve equal results from every marketing channel. Below are the most effective channels for your time and budget.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Not all marketing channels work equally well for landscaping. Here's what works, what doesn't, and where to focus.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Local SEO & Google Business Profile: Your Foundation</h3>

        <h4 className="text-lg font-bold text-slate-800 mt-6 mb-3">Google Business Profile Drives the Highest-Quality, Lowest-Cost Leads</h4>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For landscaping businesses, your Google Business Profile (GBP) has a greater impact on lead quality and cost efficiency than any social media platform.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          When homeowners search for phrases like "landscapers near me" or "lawn care [your city]," Google prioritizes local results in the map pack. These listings appear prominently—often before traditional website results—and capture users who are actively looking to hire a local service provider.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Because these searches come from high-intent homeowners, leads generated through Google Business Profile tend to convert at a higher rate and cost significantly less than leads generated through social media advertising.
        </p>

        <div className="my-8 rounded-xl overflow-hidden border border-slate-200">
          <img 
            src="/GwIzX24WAAAVxLJ.png" 
            alt="Google Local Map Pack example showing landscaping businesses"
            className="w-full"
          />
          <p className="text-sm text-slate-500 p-4 bg-slate-50">Example of a Google Local Map Pack - where most local searches start.</p>
        </div>

        <p className="text-slate-600 mb-6 leading-relaxed">
          These searches show strong intent—homeowners are ready to hire, not just browse. GBP leads convert at higher rates and cost less than those from paid social or display ads.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Conversely, social media leads come from ads that interrupt people while they browse. These may bring in more leads, but usually cost more per booked job and have lower close rates, especially if location targeting is imprecise.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Because of this, many landscaping businesses find that Facebook and Instagram leads seem cheap at first, but end up costing more than your profit margins can handle once you filter out unqualified or out-of-area inquiries.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Your Google Business Profile helps solve this problem. By keeping your profile up to date with your service area, recent reviews, project photos, and quick responses, you appear more prominently in the map pack and attract local prospects who are ready to hire. This means fewer wasted leads, lower per-job costs, and higher-quality inquiries.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          <strong>In short, your GBP brings in leads that are both higher quality and lower cost.</strong>
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Based on campaigns we've run at Turf Pro Digital for landscaping clients, <strong>organic search and direct traffic accounted for 67% of all leads</strong>—making SEO the most cost-efficient channel by far.
        </p>

        <div className="overflow-x-auto my-8">
          <p className="text-sm text-slate-500 mb-2 italic">Data from Turf Pro Digital client campaigns:</p>
          <table className="min-w-full bg-white border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Lead Source</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">% of Total Leads</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Cost Efficiency</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-6 py-4 text-slate-600">Organic Search (SEO)</td>
                <td className="px-6 py-4 text-slate-600">28%</td>
                <td className="px-6 py-4 text-green-600 font-medium">Highest</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="px-6 py-4 text-slate-600">Direct Traffic</td>
                <td className="px-6 py-4 text-slate-600">39.3%</td>
                <td className="px-6 py-4 text-green-600 font-medium">High</td>
              </tr>
              <tr className="border-b">
                <td className="px-6 py-4 text-slate-600">Paid Search (Google Ads)</td>
                <td className="px-6 py-4 text-slate-600">23.8%</td>
                <td className="px-6 py-4 text-yellow-600 font-medium">Moderate</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="px-6 py-4 text-slate-600">Facebook Ads</td>
                <td className="px-6 py-4 text-slate-600">1.2%</td>
                <td className="px-6 py-4 text-red-600 font-medium">Low</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-slate-600">Display Ads</td>
                <td className="px-6 py-4 text-slate-600">0%</td>
                <td className="px-6 py-4 text-red-600 font-medium">None</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="my-10">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Video: Understanding Digital Marketing for Landscapers</h3>
          <p className="text-slate-600 mb-4">
            Watch this breakdown of how digital marketing works for landscaping businesses:
          </p>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200">
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/-k42Q0JTYVc" 
              title="Digital Marketing for Landscapers"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            />
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Typical Acquisition Cost by Channel (Landscaping)</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Not all leads have the same cost or conversion rate. The key is cost per booked job, not just per lead.
        </p>

        <div className="overflow-x-auto my-8">
          <table className="min-w-full bg-white border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Channel</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Cost per Lead</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Cost per Booked Job</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-6 py-4 text-slate-600">Google Business Profile</td>
                <td className="px-6 py-4 text-slate-600">$0–$40</td>
                <td className="px-6 py-4 text-green-600 font-medium">$0–$40</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="px-6 py-4 text-slate-600">Google Ads (Search / Local)</td>
                <td className="px-6 py-4 text-slate-600">$40–$120</td>
                <td className="px-6 py-4 text-yellow-600 font-medium">$75–$150</td>
              </tr>
              <tr className="border-b">
                <td className="px-6 py-4 text-slate-600">Facebook / Instagram Ads</td>
                <td className="px-6 py-4 text-slate-600">$25–$75</td>
                <td className="px-6 py-4 text-red-600 font-medium">$150–$600+</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-slate-600">Display / Boosted Posts</td>
                <td className="px-6 py-4 text-slate-600">$100+</td>
                <td className="px-6 py-4 text-red-600 font-medium">$300+</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-brand-50 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 font-medium">
            <strong>The key takeaway:</strong> Low cost per lead means little unless it results in actual customers, not just inquiries. If your acquisition cost is higher than your average job value and close rate, your profit margins will shrink fast. Google Business Profile and tightly geo-targeted search ads outperform social media for profitable, local landscaping businesses.
          </p>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Why This Matters: Cost per Booked Job + LTV</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Cost per booked job only makes sense when you also look at customer lifetime value (LTV).
        </p>
        <div className="bg-slate-100 p-4 rounded-lg my-6">
          <p className="text-slate-700 font-mono text-center">
            LTV = Average Job Value x Jobs per Year x Customer Lifespan
          </p>
        </div>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For example, if a repeat customer brings in $2,500 a year for three years, their LTV is $7,500. Paying $300–$400 to get this customer is still profitable, but paying $600 or more for a one-time job isn't.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          When acquisition costs approach or exceed first-year profit, margins disappear, even with high lead volume. Channels that deliver high-intent, local leads, such as GBP and geo-targeted search ads, are more effective for sustainable landscaping growth than social media.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Where Google Business Profile Fits in Your Marketing Stack</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Before you spend more on ads, landscaping businesses should follow these steps:
        </p>
        <div className="bg-brand-50 rounded-xl p-6 my-8">
          <p className="text-slate-700 mb-4">
            <strong>Step 1:</strong> Is your Google Business Profile fully optimized and visible in the map pack? If not, fix GBP first.
          </p>
          <p className="text-slate-700 mb-4">
            <strong>Step 2:</strong> Are you capturing high-intent local searches with tightly geo-targeted Google Ads? If not, optimize search before expanding channels.
          </p>
          <p className="text-slate-700">
            <strong>Step 3:</strong> Only consider Facebook or social ads if your cost per booked job stays profitable.
          </p>
        </div>
        <p className="text-slate-600 mb-6 leading-relaxed">
          <strong>The main takeaway:</strong> Invest in the channels that deliver the most profitable leads. Avoid spending on platforms that generate leads that don't convert into profitable business.
        </p>

        <p className="text-slate-600 mb-4 leading-relaxed">
          <strong>Common Google Business Profile mistakes landscapers make:</strong>
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Incomplete profile information</li>
          <li>Not regularly adding photos of completed projects</li>
          <li>Ignoring or being slow to respond to reviews</li>
          <li>Missing service area definitions</li>
          <li>Not using Google Posts for seasonal promotions</li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Landscaping Websites That Convert (Not Just Look Good)</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          A website alone isn't enough; it must convert visitors into leads.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Industry benchmarks show landscaping website conversion rates average 1–3%, with many performing worse. With proper optimization, landing pages can achieve 5–15% conversion rates, generating more leads from the same traffic.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          If your site converts at 2%, you get 3 leads from 150 visitors. At 10%, you get 15 leads from the same traffic, without added ad spend.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Think of your website like a crew truck driving past homes—if it's optimized, more homeowners notice and reach out.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Optimizing your website often yields higher returns than simply increasing visitor numbers.
        </p>
        <p className="text-slate-600 mb-4 leading-relaxed">
          <strong>What a converting landscaping website needs:</strong>
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Clear services</strong> – Visitors should immediately understand what you offer</li>
          <li><strong>Strong calls to action</strong> – Guide every visitor toward requesting a quote</li>
          <li><strong>Mobile speed</strong> – Most searches happen on phones; slow sites lose leads</li>
          <li><strong>Easy quote forms</strong> – Keep forms short: name, email, phone, and project type</li>
          <li><strong>Trust signals</strong> – Reviews, local photos, years in business, licenses, and insurance</li>
        </ul>

        <p className="text-slate-600 mb-6 leading-relaxed">
          Google Ads can bring in leads fast, but you can also waste money if you're not careful. In one Turf Pro Digital client campaign, the cost per lead was $270 before improvements—well above target.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          To quickly reduce wasted spend, add the negative keyword 'ideas.' Excluding terms like 'landscaping ideas' avoids clicks from those seeking information, not services. This lowers costs and improves lead quality.
        </p>
        <p className="text-slate-600 mb-4 leading-relaxed">
          <strong>The main culprits behind high costs:</strong>
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Broad keywords that attract non-buyers ("landscaping ideas" vs "landscaping service near me")</li>
          <li>Poor geo-targeting that shows ads outside your service area</li>
          <li>Sending traffic to your homepage instead of dedicated landing pages</li>
          <li>No call tracking to measure what's actually working</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          <strong>Key takeaway:</strong> Use Google Ads to drive leads quickly, expand into new service areas, or boost visibility during peak seasons. Remember, ads should complement—not replace—your strong organic presence.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Social Media & Facebook Ads: Where They Fit (and Where They Don't)</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Facebook ads often report low cost-per-lead figures, but many landscaping businesses struggle to generate consistent, qualified customers. The challenge is not the number of clicks or form submissions, but the intent behind them.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Unlike search ads, Facebook interrupts people while they're browsing—they're not looking for landscaping services. This might get you cheap leads on paper, but often leads to fewer closed jobs, more out-of-area inquiries, and customers who are mainly looking for the lowest price.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          In one Turf Pro Digital campaign, <strong>Facebook retargeting generated only 2 qualified leads from $1,200 in ad spend</strong>. After excluding unqualified and out-of-area inquiries, the effective cost per usable lead was $600.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For most landscapers, when the cost per usable lead exceeds approximately $75–$100, acquisition costs begin to strain profit margins after accounting for close rates, labor, fuel, and materials. Website click campaigns performed even worse, highlighting the need to deprioritize this channel for direct lead generation.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The $75–$100 range isn't an official industry benchmark, but it's a practical cutoff for most landscaping businesses.
        </p>
        <p className="text-slate-600 mb-4 leading-relaxed">
          <strong>Here's why:</strong>
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Paid landscaping leads typically close at 10–20%</li>
          <li>Cost per booked job = Cost per lead / Close rate</li>
          <li>If a lead costs $100 and closes at 20%, the cost per booked job is $500</li>
          <li>If that same lead closes at 10%, the cost per booked job jumps to $1,000</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For many landscapers—especially those offering mowing, fertilization, or seasonal maintenance—acquisition costs quickly consume first-year profits once labor, fuel, materials, and overhead are factored in.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          That's why, in real life, if your cost per usable lead goes above roughly $75–$100, your profit margins shrink—unless the customer has a high lifetime value or fits perfectly into your current route.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          At that stage, the question is not how to improve the campaign, but whether the channel merits any budget allocation.
        </p>
        <p className="text-slate-600 mb-4 leading-relaxed">
          This doesn't mean social media is useless, but it serves a different purpose:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Brand awareness</strong> – Showcasing your work builds recognition over time</li>
          <li><strong>Recruiting</strong> – Finding employees through local Facebook groups</li>
          <li><strong>Retargeting</strong> – Reminding website visitors to come back (but don't expect high conversion)</li>
          <li><strong>Community engagement</strong> – Connecting with local homeowner groups</li>
        </ul>

        <div className="bg-slate-100 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 font-medium">
            <strong>Main point:</strong> Social media helps with brand building and hiring, but it's not a reliable way to get leads for most landscaping companies.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Landscaping Marketing Ideas That Actually Work Long-Term</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Beyond the core digital channels, here are proven strategies that build sustainable growth:
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Referral Programs</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Happy customers are your best promoters. Set up a simple referral program by giving a service credit or discount to both the person who refers and the new customer. Make it easy by giving customers a link or code they can share.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Email Follow-Ups</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Stay in touch with past customers by sending seasonal email reminders—like spring cleanup notices in February, fall aeration reminders in August, and holiday lighting offers in October. Simple, timely emails help bring in repeat business without extra ad costs.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Review Generation Systems</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Reviews have a big impact on your local SEO and customer trust. Set up a system to send an automatic text or email with a direct Google review link after every job. Aim for at least 5–10 new reviews each month.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Seasonal Promotions</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Plan your promotions around the seasons. Offer early-bird discounts for spring cleanups, summer maintenance packages, and fall leaf removal deals. Share these offers by email, on your website, and through Google Posts.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Upsells Over New Customer Acquisition</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          It's cheaper to sell more services to your current customers than to find new ones. For example, offer mulching to mowing clients or suggest a seasonal color package after a spring cleanup. Set up your marketing to grow relationships with the customers you already have.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Common Landscaping Marketing Mistakes That Waste Money</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Learning from others' mistakes is cheaper than making your own. Here are the most common money-wasters:
        </p>

        <div className="overflow-x-auto my-8">
          <table className="min-w-full bg-white border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-red-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Mistake</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">Why It Fails</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 border-b">What to Do Instead</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-6 py-4 text-slate-600">Hiring generic agencies</td>
                <td className="px-6 py-4 text-slate-600">They don't always understand landscaping seasonality or local service dynamics</td>
                <td className="px-6 py-4 text-slate-600">Work with industry-specific marketers</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="px-6 py-4 text-slate-600">Chasing followers</td>
                <td className="px-6 py-4 text-slate-600">Social media followers don't pay bills; leads do</td>
                <td className="px-6 py-4 text-slate-600">Focus on lead generation, not vanity metrics</td>
              </tr>
              <tr className="border-b">
                <td className="px-6 py-4 text-slate-600">Running ads without tracking</td>
                <td className="px-6 py-4 text-slate-600">You can't improve what you can't measure</td>
                <td className="px-6 py-4 text-slate-600">Set up call tracking and form analytics</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="px-6 py-4 text-slate-600">Ignoring Google Business Profile</td>
                <td className="px-6 py-4 text-slate-600">You miss the local map pack where most searches happen</td>
                <td className="px-6 py-4 text-slate-600">Optimize and update GBP weekly</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-slate-600">No service area targeting</td>
                <td className="px-6 py-4 text-slate-600">~29% of ad leads come from outside service areas</td>
                <td className="px-6 py-4 text-slate-600">Implement strict geo-targeting on all campaigns</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">How to Build a Simple Digital Marketing Plan for Your Landscaping Business</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          If all this feels overwhelming, here's a simple step-by-step plan to get started:
        </p>

        <div className="bg-brand-50 rounded-xl p-6 my-8">
          <h4 className="font-bold text-slate-900 mb-4">Step 1: Lock Down Your Google Business Profile</h4>
          <p className="text-slate-600 mb-4">Fill out every section, add photos, quickly reply to reviews with detail, and post updates every week. This is the base of your online presence.</p>
          
          <h4 className="font-bold text-slate-900 mb-4">Step 2: Fix Website Conversion Issues</h4>
          <p className="text-slate-600 mb-4">Make sure your website clearly lists your services, shows your phone number, has easy quote forms, and works well on phones. Test your forms every month.</p>
          
          <h4 className="font-bold text-slate-900 mb-4">Step 3: Choose One Paid Channel</h4>
          <p className="text-slate-600 mb-4">If you need leads right away, start with Google Ads that target high-intent local keywords. Set a small budget and track your results weekly.</p>
          
          <h4 className="font-bold text-slate-900 mb-4">Step 4: Track Calls and Forms</h4>
          <p className="text-slate-600 mb-4">Use call-tracking software to see which marketing sources bring in leads. If you don't track, you're just guessing.</p>
          
          <h4 className="font-bold text-slate-900 mb-4">Step 5: Adjust Seasonally</h4>
          <p className="text-slate-600 mb-4">Boost your ad spend before the spring rush, promote fall services in late summer, and plan your marketing calendar at least 90 days ahead.</p>
        </div>

        <div className="my-8 rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-r from-slate-50 to-white p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-20 h-20 rounded-full bg-brand-600 flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">30</span>
              </div>
              <h5 className="font-bold text-slate-900 text-lg">30 Days</h5>
              <p className="text-brand-600 font-semibold">Google Ads</p>
              <p className="text-slate-500 text-sm mt-1">Quick lead generation</p>
            </div>
            <div className="hidden md:block w-16 h-1 bg-gradient-to-r from-brand-600 to-blue-500"></div>
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">90</span>
              </div>
              <h5 className="font-bold text-slate-900 text-lg">90 Days</h5>
              <p className="text-blue-500 font-semibold">SEO</p>
              <p className="text-slate-500 text-sm mt-1">Building momentum</p>
            </div>
            <div className="hidden md:block w-16 h-1 bg-gradient-to-r from-blue-500 to-amber-500"></div>
            <div className="flex flex-col items-center text-center flex-1">
              <div className="w-20 h-20 rounded-full bg-amber-500 flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">6-12</span>
              </div>
              <h5 className="font-bold text-slate-900 text-lg">6-12 Months</h5>
              <p className="text-amber-600 font-semibold">Organic</p>
              <p className="text-slate-500 text-sm mt-1">Sustainable growth</p>
            </div>
          </div>
          <p className="text-sm text-slate-500 text-center mt-6 pt-4 border-t border-slate-200">Digital marketing results follow a predictable timeline - some channels work quickly while others compound over time.</p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">How Long Does Landscaping Digital Marketing Take to Work?</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          As you put your plan into action, you might wonder how long it takes to see results from digital marketing. Some channels work in weeks, while others take months. Knowing these timelines helps you set the right expectations and budget.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Set realistic expectations by channel:
        </p>

        <h4 className="text-lg font-bold text-slate-800 mt-6 mb-3">30 Days</h4>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Google Ads can begin generating leads quickly once campaigns are live. Google Business Profile optimizations may start improving visibility in local results, and website changes can immediately impact conversion rates—especially if there were major usability issues.
        </p>

        <h4 className="text-lg font-bold text-slate-800 mt-6 mb-3">90 Days</h4>
        <p className="text-slate-600 mb-6 leading-relaxed">
          SEO efforts typically start gaining traction, review generation builds momentum, and there's enough performance data to refine ad targeting, budgets, and messaging with confidence.
        </p>

        <h4 className="text-lg font-bold text-slate-800 mt-6 mb-3">6-12 Months</h4>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Organic rankings become more stable, referral systems contribute consistent leads, and brand recognition within your service area grows in a measurable way. At this stage, marketing becomes more predictable and less reactive.
        </p>

        <div className="bg-brand-50 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 font-medium">
            <strong>Main point:</strong> Paid ads are more likely to bring quick results, but they stop as soon as you stop spending. SEO, reputation, and referrals take longer to build, but once they're in place, they keep bringing in leads without extra ad costs.
          </p>
        </div>

        <p className="text-slate-600 mb-6 leading-relaxed">
          With these timelines in mind, think about whether you want to handle your marketing yourself or work with an agency.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Do You Need a Landscaping Marketing Agency?</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          This decision depends on your available time, expertise, and growth objectives. Below is a comparison of both approaches:
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">DIY Marketing</h3>
        <p className="text-slate-600 mb-4 leading-relaxed"><strong>Pros:</strong></p>
        <ul className="list-disc list-inside text-slate-600 mb-4 space-y-2 ml-4">
          <li>Lower cost</li>
          <li>Full control</li>
          <li>Learn valuable skills</li>
        </ul>
        <p className="text-slate-600 mb-4 leading-relaxed"><strong>Cons:</strong></p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Significant time investment</li>
          <li>Steep learning curve</li>
          <li>Mistakes can end up costing you a lot</li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Working With an Agency</h3>
        <p className="text-slate-600 mb-4 leading-relaxed"><strong>Pros:</strong></p>
        <ul className="list-disc list-inside text-slate-600 mb-4 space-y-2 ml-4">
          <li>Expertise and proven systems</li>
          <li>Faster results</li>
          <li>Allows you to focus on running your business</li>
        </ul>
        <p className="text-slate-600 mb-4 leading-relaxed"><strong>Cons:</strong></p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Monthly investment</li>
          <li>It takes work to find the right agency</li>
          <li>Some agencies might promise too much and deliver too little</li>
        </ul>

        <p className="text-slate-600 mb-4 leading-relaxed">
          <strong>Red flags to avoid when choosing an agency:</strong>
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>No experience with landscaping or home services</li>
          <li>Long-term contracts with no performance guarantees</li>
          <li>Can't explain where your money goes</li>
          <li>Focus on vanity metrics instead of leads</li>
          <li>Won't give you access to your own accounts</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Frequently Asked Questions</h2>

        <div className="space-y-6 my-8">
          <div className="bg-slate-50 rounded-lg p-6">
            <h4 className="font-bold text-slate-900 mb-2">How much should a landscaping business spend on marketing?</h4>
            <p className="text-slate-600">Most successful landscaping businesses spend 5–10% of their gross revenue on marketing. For example, if your business makes $500,000 a year, you'd set aside $25,000–$50,000 for marketing. Start small and increase your budget as you see what works.</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-6">
            <h4 className="font-bold text-slate-900 mb-2">Is SEO or Google Ads better for landscapers?</h4>
            <p className="text-slate-600">Both have their place. Google Ads are more likely to bring in leads right away but need ongoing spending. SEO takes longer but can help bring in leads without constant ad costs. The best plan is to use ads for quick results while you build up your organic presence.</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-6">
            <h4 className="font-bold text-slate-900 mb-2">Do landscaping companies need social media?</h4>
            <p className="text-slate-600">According to <a href="https://sproutsocial.com/insights/social-media-statistics/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Sprout Social</a>, social media is good for building your brand, learning about the industry, and improving customer service, but it shouldn't be your main way to get leads. Post project photos often and connect with local community groups.</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-6">
            <h4 className="font-bold text-slate-900 mb-2">How do landscapers get consistent leads?</h4>
            <p className="text-slate-600">Consistency comes from having systems, not just random tactics. Build a marketing engine with an optimized Google Business Profile, a website that converts, a review system, email follow-ups, and targeted ads. When these all work together, you'll get steady leads.</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Final Thoughts: Digital Marketing That Actually Grows Landscaping Businesses</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Effective digital marketing for landscapers comes down to three principles:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Local intent matters most</strong> – Focus on people searching for services in your area right now</li>
          <li><strong>Systems beat tactics</strong> – Set up repeatable processes, not just one-off campaigns</li>
          <li><strong>Consistency compounds</strong> – Small, regular efforts work better than big, one-time pushes</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The fastest-growing landscaping businesses aren't the ones with the biggest marketing budgets. They're the ones that spend wisely on channels that bring in good local leads and have systems to turn those leads into loyal customers.
        </p>

        <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 mt-10 mb-8">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Key Takeaways (Based on Turf Pro Digital Campaign Data)</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
              <span className="text-slate-600"><strong>Most results came from organic search and direct traffic.</strong> In our client campaigns, organic search and direct traffic made up 67% of all leads. This shows why you should focus on SEO and your Google Business Profile before spending more on paid ads.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
              <span className="text-slate-600"><strong>Bad geo-targeting quickly wastes your ad budget.</strong> Almost 29% of paid ad leads came from outside our service areas because the location settings were too broad. Tightening your service-area targeting is one of the best ways to cut waste and get better leads.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
              <span className="text-slate-600"><strong>Your website's conversion rate matters more than how much traffic you get.</strong> Industry data shows the average website conversion rate is 2.35%, and the top 25% of sites convert at 5.31% or higher. In landscaping, 1–3% is normal, but with optimized landing pages, you can reach 5–15% and get a lot more leads from the same visitors.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
              <span className="text-slate-600"><strong>From our campaign experience, Facebook ads usually don't work well for getting direct leads.</strong> Social media is better for building your brand and recruiting than for finding new customers.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
              <span className="text-slate-600"><strong>Systems work better than one-off campaigns.</strong> You'll get the most consistent results from repeatable systems like review generation, follow-up emails, and seasonal promotions—not from one-time marketing pushes.</span>
            </li>
          </ul>
        </div>

        <div className="bg-brand-600 text-white rounded-xl p-8 mt-10">
          <h3 className="text-xl font-bold mb-3">Ready to Build a Marketing System That Works?</h3>
          <p className="text-brand-100 mb-6">
            If you want help building a marketing system designed specifically for landscaping businesses, we can help. Get a free audit of your current marketing and discover where you're leaving leads on the table.
          </p>
          <Link 
            to="/#contact" 
            className="inline-flex items-center gap-2 bg-white text-brand-600 font-bold px-6 py-3 rounded-lg hover:bg-brand-50 transition-colors"
          >
            Get Your Free Marketing Audit
          </Link>
        </div>
      </>
    )
  },
  "seo-tips-that-move-the-needle": {
    title: "5 SEO Tips That Actually Move the Needle",
    date: "December 15, 2025",
    readTime: "10 min read",
    category: "SEO",
    image: "/GwIzX24WAAAVxLJ.png",
    content: (
      <>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed italic">
          Before writing the tips themselves, it's worth grounding the goal. SEO isn't about tricks or chasing Google updates—it's about making your site the clearest, most useful answer to a real human question, then removing friction so search engines can recognize that clarity. The five tips below focus on fundamentals that compound over time, rather than tactics that burn out after one algorithm change.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Start With Search Intent, Not Keywords</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          One of the biggest SEO mistakes is treating keywords as the goal rather than a signal. A keyword is simply a proxy for intent. If you don't understand why someone is searching, ranking won't translate into traffic that converts.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Search intent generally falls into four buckets:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Informational</strong> (learn something)</li>
          <li><strong>Navigational</strong> (find a specific site or brand)</li>
          <li><strong>Commercial</strong> (research before buying)</li>
          <li><strong>Transactional</strong> (ready to take action)</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Before you write a single word, Google your target keyword and study the first page:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Are the top results blog posts, tools, category pages, or landing pages?</li>
          <li>Are they long-form guides or short answers?</li>
          <li>Are they beginner-focused or expert-level?</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Google is already telling you what it believes satisfies that intent. Your job is not to outsmart that—it's to align with it and then do it better.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          For example, if the top results are list-based blog posts and you publish a thin sales page, you're fighting gravity. Match the intent first, then differentiate with depth, clarity, or freshness.
        </p>
        <div className="bg-brand-50 border-l-4 border-brand-500 p-4 my-6">
          <p className="text-slate-700 font-medium">
            <strong>Actionable takeaway:</strong> Define the job to be done behind every keyword before creating content. Write for the intent, then optimize for the keyword—not the other way around.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Create One Truly Excellent Page Instead of Five Mediocre Ones</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          SEO rewards depth and authority far more than volume. Publishing multiple overlapping articles on similar topics often cannibalizes your own rankings and dilutes topical authority.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Instead, aim for:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>One primary "pillar" page per core topic</li>
          <li>Supporting sections that fully answer related sub-questions</li>
          <li>Internal links that reinforce hierarchy, not competition</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          A strong page typically includes:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>A clear, specific headline</li>
          <li>Logical subheadings that mirror how people think about the topic</li>
          <li>Concrete examples, visuals, or step-by-step explanations</li>
          <li>Updated information that reflects current reality</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Search engines increasingly evaluate content holistically. They look at whether a page completely solves the problem, not just whether it repeats a keyword enough times.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          If your page can realistically be summarized in 300 words, it probably doesn't deserve to rank for a competitive query.
        </p>
        <div className="bg-brand-50 border-l-4 border-brand-500 p-4 my-6">
          <p className="text-slate-700 font-medium">
            <strong>Actionable takeaway:</strong> Audit your existing content. Merge or redirect overlapping posts into a single, authoritative resource whenever possible.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Optimize for Humans First, Then Search Engines</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Modern SEO is largely a byproduct of good user experience. Metrics like time on page, scroll depth, and pogo-sticking (users quickly returning to search results) act as indirect quality signals.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          To optimize for humans:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Write in plain language, not corporate jargon</li>
          <li>Use short paragraphs and clear spacing</li>
          <li>Break up text with descriptive subheadings</li>
          <li>Put the most important information early</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Avoid over-optimization. Stuffing keywords into every sentence doesn't help and often hurts. Google's language models are extremely good at understanding context and synonyms.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Instead of repeating the same phrase:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Use natural variations</li>
          <li>Answer related questions</li>
          <li>Include supporting concepts that signal topical relevance</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          If a page feels exhausting to read, it will underperform—no matter how "optimized" it looks on paper.
        </p>
        <div className="bg-brand-50 border-l-4 border-brand-500 p-4 my-6">
          <p className="text-slate-700 font-medium">
            <strong>Actionable takeaway:</strong> After writing, read your page out loud. If it doesn't sound like something a smart human would say, revise it.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Build Internal Links With Intention</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Internal linking is one of the most underutilized SEO levers—and one of the safest. It helps search engines understand:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Which pages matter most</li>
          <li>How topics relate to each other</li>
          <li>Where authority should flow</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Good internal linking is deliberate, not random.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Best practices:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Link from high-authority pages to important conversion or pillar pages</li>
          <li>Use descriptive anchor text (avoid "click here")</li>
          <li>Maintain a clear content hierarchy (homepage → category → detail)</li>
          <li>Ensure important pages are no more than a few clicks from the homepage</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Internal links also improve usability by guiding readers deeper into your site. This increases engagement and reduces bounce rates—both positive secondary effects for SEO.
        </p>
        <div className="bg-brand-50 border-l-4 border-brand-500 p-4 my-6">
          <p className="text-slate-700 font-medium">
            <strong>Actionable takeaway:</strong> Every time you publish a new page, add at least 3–5 internal links from relevant existing content pointing to it.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">5. Technical SEO: Fix the Bottlenecks, Don't Chase Perfection</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          You don't need a flawless technical setup to rank—but you do need to eliminate obvious friction.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The most impactful technical SEO factors tend to be:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Page speed:</strong> Slow sites lose rankings and conversions</li>
          <li><strong>Mobile usability:</strong> Most searches are mobile-first</li>
          <li><strong>Indexability:</strong> Pages must be crawlable and properly indexed</li>
          <li><strong>Clean URLs and structure:</strong> Simple beats clever</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Focus on fundamentals:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Compress images</li>
          <li>Avoid bloated scripts and unnecessary plugins</li>
          <li>Use proper heading structure (H1, H2, H3)</li>
          <li>Ensure canonical tags and redirects are correct</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Many sites fail not because of advanced issues, but because basic ones compound: slow load times, broken links, duplicate pages, or poor mobile layouts.
        </p>
        <div className="bg-brand-50 border-l-4 border-brand-500 p-4 my-6">
          <p className="text-slate-700 font-medium">
            <strong>Actionable takeaway:</strong> Run a technical audit quarterly. Fix high-impact issues first and ignore low-priority "SEO noise."
          </p>
        </div>

        <div className="my-10 rounded-xl overflow-hidden border border-slate-200">
          <img 
            src="/seo-example-website.png" 
            alt="Example of a well-optimized website with clear call-to-actions and professional design"
            className="w-full"
          />
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Final Thoughts: SEO Is a Long Game</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          SEO works best when treated as an asset, not a campaign. The highest-performing sites are built around:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Clear intent</li>
          <li>High-quality, evergreen content</li>
          <li>Strong internal structure</li>
          <li>Consistent incremental improvement</li>
        </ul>
        <p className="text-slate-600 mb-6 leading-relaxed">
          If you apply these five tips consistently, rankings become a side effect of doing the right things well. Over time, that compounds into durable traffic that doesn't disappear the moment you stop paying for ads.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed font-medium">
          The goal isn't to game search engines—it's to become the obvious answer.
        </p>

        <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 mt-10">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Improve Your SEO?</h3>
          <p className="text-slate-600 mb-4">
            Get a free SEO audit of your landscaping website and discover opportunities to improve your search rankings.
          </p>
          <Link 
            to="/#contact" 
            className="inline-flex items-center gap-2 bg-brand-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-brand-700 transition-colors"
          >
            Get Your Free Audit
          </Link>
        </div>
      </>
    )
  },
  "professional-lawn-aeration-services": {
    title: "Professional Lawn Aeration Services: The Complete Guide to a Healthier Lawn",
    date: "December 31, 2025",
    readTime: "12 min read",
    category: "Lawn Care",
    image: "/blog-lawn-aeration-header.png",
    content: (
      <>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          Have you noticed brown spots, thinning grass, or water pooling on your lawn? These telltale signs indicate your soil may be compacted and could benefit from professional aeration. Core aeration helps your lawn breathe, absorb nutrients, and stay healthy year-round.
        </p>

        <div className="my-10">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Watch: Understanding Lawn Aeration</h3>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200">
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/vXwKJ6HS2Qo?rel=0" 
              title="Lawn Aeration Explained"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">What Is Lawn Core Aeration?</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Core aeration removes small plugs of soil from your lawn, creating channels for air, water, and nutrients to reach the roots. This process loosens compacted soil, allowing roots to grow deeper and absorb more nutrients.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Professional-grade equipment extracts soil cores 2 to 3 inches deep and about half an inch in diameter, spaced evenly across your lawn. The cores remain on the surface, where they naturally decompose over 2 to 3 weeks, returning beneficial nutrients and microorganisms to the soil.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Benefits of Professional Lawn Aeration</h2>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Improved Root Development</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Core aeration creates space for grass roots to expand and grow deeper. This results in a stronger, more drought-resistant lawn that can better withstand weather extremes throughout the seasons.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Enhanced Water and Nutrient Absorption</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Aeration helps reduce water runoff and puddling by enabling water to penetrate deeper into the soil. This means more efficient watering and better utilization of fertilizers and nutrients you apply to your lawn.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Reduced Thatch Buildup</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Aeration breaks up thatch, the layer of dead grass and debris between the soil and grass blades. Excessive thatch can block water and nutrients from reaching roots. By creating openings in the soil, water reaches roots more easily and thatch breaks down faster over time.
        </p>

        <div className="bg-brand-50 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 font-medium">
            <strong>Ready to transform your lawn?</strong> Professional lawn aeration services are just a call away. Contact us today to schedule your service or get a free quote.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">When Is the Best Time to Aerate Your Lawn?</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Timing is crucial for lawn aeration success. The ideal window depends on your climate and grass type, but here are the general guidelines:
        </p>

        <div className="flex flex-col md:flex-row gap-6 my-8">
          <div className="flex-shrink-0">
            <img 
              src="/blog-aeration-calendar.png" 
              alt="Calendar showing best times for lawn aeration - September through October and March through April highlighted" 
              className="w-full md:w-72 h-auto rounded-xl border border-slate-200"
            />
          </div>
          <div className="flex-1">
            <ul className="list-disc list-outside text-slate-600 space-y-4 ml-5">
              <li>
                <strong className="text-slate-900">Early Fall (September through October):</strong>
                <span className="text-slate-600"> This is the optimal time for most cool-season lawns. Cool temperatures and adequate moisture create ideal conditions for grass recovery and root development before winter dormancy sets in.</span>
              </li>
              <li>
                <strong className="text-slate-900">Early Spring (March through April):</strong>
                <span className="text-slate-600"> Early to mid-spring, after the soil thaws and before summer heat, is an alternative. However, spring aeration can bring weed and crabgrass seeds to the surface, making them more difficult to control during summer. For this reason, fall is generally preferred.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-100 border border-slate-200 rounded-xl p-6 my-8">
          <p className="text-slate-700">
            <strong>Important:</strong> Aerating too close to summer can leave soil exposed, causing moisture loss. If the soil doesn't receive sufficient watering while exposed, it can dry out and stress your lawn.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">How Often Should You Aerate Your Lawn?</h2>

        <div className="bg-brand-50 border-l-4 border-brand-500 p-6 my-8">
          <p className="text-slate-700 font-medium italic">
            "Most residential lawns benefit from annual aeration. Lawns with heavy use or dense clay soil may require aeration twice a year."
          </p>
        </div>

        <p className="text-slate-600 mb-4 leading-relaxed">
          The ideal frequency depends on several factors:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li><strong>Soil Type:</strong> Clay soils compact more quickly and may need aeration twice a year.</li>
          <li><strong>Lawn Traffic:</strong> Lawns that see frequent use, including play areas and pet runs, may require more frequent aeration.</li>
          <li><strong>Lawn Age:</strong> Newer lawns usually require less frequent aeration if installed properly. However, many new construction homes have minimal topsoil or poor-quality soil, making frequent aeration and overseeding beneficial.</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">The Professional Lawn Aeration Process</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Here's what to expect when you schedule professional aeration services:
        </p>

        <div className="space-y-6 my-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Initial Lawn Assessment</h4>
              <p className="text-slate-600">We start with a professional assessment to check for compacted soil, thatch buildup, and any areas that need special attention.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Core Aeration</h4>
              <p className="text-slate-600">Using professional equipment, we extract evenly spaced soil cores across your entire lawn for consistent coverage.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Post-Aeration Care</h4>
              <p className="text-slate-600">We provide specific instructions for watering and maintenance following aeration to maximize results.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Optional Overseeding</h4>
              <p className="text-slate-600">We often recommend overseeding immediately after aeration because the holes provide ideal conditions for seed germination.</p>
            </div>
          </div>
        </div>

        <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 my-8">
          <p className="text-slate-700">
            <strong>Pro Tip:</strong> Water your lawn the day before your scheduled service to loosen the soil. This allows for deeper, more effective aeration.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Professional Equipment Makes a Difference</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Professional lawn care companies invest in commercial-grade aerator machines that deliver superior results compared to rental equipment or pull-behind attachments. Here's what sets professional equipment apart:
        </p>
        <ul className="list-disc list-inside text-slate-600 mb-6 space-y-2 ml-4">
          <li>Removes soil cores more consistently and at the ideal depth</li>
          <li>Covers ground more efficiently with proper spacing between cores</li>
          <li>Provides adjustable settings to address different soil conditions</li>
          <li>Delivers better results with less damage to your existing turf</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Frequently Asked Questions About Lawn Aeration</h2>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">How much does lawn aeration cost?</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Lawn aeration costs depend on your yard's size and condition. Most core aeration services for average residential lawns range from $150 to $300. Contact us for a free, customized quote based on your specific property.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Should I remove the soil plugs after aeration?</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          No, leave the soil cores on your lawn. They contain beneficial microorganisms and nutrients that will break down over 2 to 3 weeks and return to the soil naturally. This is part of the aeration benefit.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Can I mow my lawn after aeration?</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Yes, you can mow immediately after aeration. The soil plugs won't interfere with your mower and will break down faster with regular mowing.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">Is aeration the same as dethatching?</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          No, they are different services. Dethatching mechanically removes the layer of dead grass and debris on the surface, while aeration creates holes in the soil to allow air, water, and nutrients to reach the roots more easily. Many lawns benefit from both services, and regular aeration can help break down thatch over time.
        </p>

        <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 mt-10">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Ready for a Healthier, More Beautiful Lawn?</h3>
          <p className="text-slate-600 mb-4">
            Schedule your lawn aeration service today and take the first step toward a lush, green lawn you'll love. Get a free quote customized to your property.
          </p>
          <Link 
            to="/#audit" 
            className="inline-flex items-center gap-2 bg-brand-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-brand-700 transition-colors"
          >
            Get Your Free Quote
          </Link>
        </div>
      </>
    )
  }
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogContent[slug] : null;

  if (!post) {
    return (
      <div className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        <Navigation />
        <main className="pt-32 pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-slate-600 mb-8">The article you're looking for doesn't exist.</p>
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900 antialiased min-h-screen">
      <Navigation />
      
      <main className="pt-32 pb-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 transition-colors mb-8"
            data-testid="link-back-to-blog"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <div className="mb-8">
            <span className="inline-block bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4" data-testid="text-article-title">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden mb-10">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-64 md:h-80 object-cover"
              data-testid="img-article-hero"
            />
          </div>

          <div className="prose prose-slate max-w-none">
            {post.content}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
