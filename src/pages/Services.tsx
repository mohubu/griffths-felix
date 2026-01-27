import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import ServiceCardDark from '../components/ServiceCardDark'
import Button from '../components/Button'
import { getBackgroundImageUrl } from '../utils/cdn'
import {
  BarChart3,
  Users,
  Briefcase,
  TrendingUp,
  Award,
  CheckCircle,
  FileText,
  Target,
  TrendingDown,
  Network,
  Shield,
  Lightbulb,
} from 'lucide-react'

export default function Services() {
  const tmtServices = [
    {
      title: 'Net Promoter Surveys (NPS)',
      description:
        'We use tried and tested tools to determine customer loyalty of your customer base. The methodologies are applicable to B2B, B2C and B2G.',
    },
    {
      title: 'Design of Business Models and Operating Models',
      description:
        'We have adopted the use of business modelling canvas technique to derive appropriate position of business at various levels. Our design methodologies are anchored on community, shareholder and customer value propositions of the business.',
    },
    {
      title: 'Strategy for Managing the Regulator',
      description:
        'Regulators primarily use the law to run the industry. Subsidiary regulatory instruments include Licenses, Authorisations, Regulations, Policies, Directives and Guidelines. We design an all-encompassing strategy whose thrust is: Compliance to license conditions, responding to regulatory consultative programs, lobbying for scarce resources, and influencing regulation.',
    },
    {
      title: 'Guidance and support in obtaining ICT licence',
      description:
        "BOCRA's diversified ICT licensing framework was introduced in 2015. The framework was designed to offer an inclusive opportunity for various players to enter the market. We provide guidance on licence application procedure for Type Approval, Radio Licences, Network Facilities Provider (NFP) licence and Services/Applications Provider (SAP) licences.",
    },
    {
      title: 'Regulatory compliance',
      description:
        'Regulatory compliance is a legal requirement for any licensed and regulated service provider. We design a (multi-year) regulatory compliance program that averts contravention of the license conditions. We support you in gaining an understanding of BOCRA\'s future regulatory plans in order that you may favourably position yourself to align your resources to meet regulatory compliance/expectations.',
    },
    {
      title: 'Market insights/analysis and future trends',
      description:
        'The world moves faster than the local TMT sector. Botswana, similar to the rest of Africa and other developing nations, plays catch up. We are able to share the latest market trends in Botswana relative to the rest of the world and the region. We offer advice on the areas that you have to focus on because we have been part of the TMT sector developmental agenda. We draw our insights from the Smart Botswana Digital Connectivity programme, National Broadband Strategy, Botswana Economic Transformation Plan, National Development Plans and other developmental plans of significance.',
    },
    {
      title: 'Situation Analysis',
      description:
        'We use various tools to present situation analysis as a way of providing intelligence on what obtains in the market. Our analysis is supported by compelling market data drawn from credible secondary sources. The purpose of the situation analysis is to help our clients and stakeholders make data backed decisions on matters that affect their business.',
    },
    {
      title: 'ICT Needs Assessments and Needs Profiling',
      description:
        'We analyse the economies of the communities and provide detailed description of communication needs (telecom, Internet, radio, TV, postal). We offer advise on types of technologies to use and the financial implications.',
    },
    {
      title: 'Industry Regulation',
      description:
        'Advisory services on pricing regulation, licensing, numbering management, spectrum management, regulatory fees and Regulatory Impact Assessments (RIA). We also provide market analysis for regulatory decision making.',
    },
    {
      title: 'Network quality performance management',
      description:
        'We use hybrid methodology of managing network quality where both service provider metrics of performance are pitted against user experience (or user perception). User experience is obtained through research. We use statistical sampling techniques to select user sites for continuous monitoring and in other instances we use judgemental or targeted samples for targeted testing.',
    },
  ]

  const marketResearchServices = [
    {
      title: 'Facilitation of Focus Group Discussions',
      description:
        'This is indispensable qualitative research solution where the subject under discussion is complex or requires collective input by groups. Our strength is in designing end-to-end methodology and execution: Identifying the business problem, selecting participants, facilitating and moderating discussions, preparing reports and advising the business on pain points and success areas.',
    },
    {
      title: 'Consumer Surveys and Consumer Satisfaction Surveys',
      description:
        'Consumer surveys are conducted for different purposes. Our surveys are purpose designed to extract compelling data out of the subjects of interest. One of the purposes of consumer survey is to determine customer satisfaction as an indicator of how the customer perceives your services and products.',
    },
    {
      title: 'Perception Surveys',
      description:
        'Understanding stakeholder perceptions to guide strategic decisions and brand positioning.',
    },
    {
      title: 'Benchmarking',
      description:
        'It is a practice of comparing business processes and performance metrics to industry\'s bests and best practise from other companies. Our client\'s interest might be to excel in a specific segment of the market as opposed to all segments. We identify operations or companies which can be used as benchmarks having designed comparison metrics for benchmarking such as industry trends, averages, leaders, pioneers, trailblazers, etc.',
    },
    {
      title: 'Product/Service Demand Surveys',
      description:
        'Demand is generally measured in terms of use or adoption of a service or product. We provide insights on short term and long term demand for services or products having considered a set of factors at play. To derive long term demand, where certainty is eroded, we rely on expert opinion to determine the efficacy of our models.',
    },
    {
      title: 'Customer Profiling and Market Segmentation',
      description:
        'For any business to offer strong value proposition, there has to be clarity on the customer segments of interest. All customers differ is a principle that is well understood in marketing and the principle is fulfilled through segmentation. The segmentation is followed by thorough profiling to understand the persona of each customer. This provides opportunity to design compelling value propositions to the customers.',
    },
    {
      title: 'Analysis of Competition, - Market Strength and Positioning',
      description:
        'We are able to measure the "size of the pie" that you are competing for. We offer advise on your market strength and how your business fares against its major competitors in specified market segments. Research in this area is primarily based on secondary data sources and in-depth expert interviews where possible.',
    },
    {
      title: 'Policy Impact Analysis (PIA)',
      description:
        'It is new practise that for any policy change or policy introduction, the implementing authority must know beforehand, the likely impact of the policy on the business, community and environment. We use Policy Impact Analysis (PIA) to determine the likely impact so that informed decision can be reached on whether or not to implement the policy. Our analysis is data based as well as qualitative, for completeness.',
    },
  ]

  const projectManagementServices = [
    {
      title: 'Project Management and Monitoring of infrastructure rollout',
      description:
        'PPADB recognised in Project Management (Code 311). We are Prince2 project management methodology oriented and we have put our skill to practice in over 15 short term projects and numerous long term projects in a period of 5 years!',
    },
  ]

  const statisticalServices = [
    {
      title: 'Forecasting',
      description:
        'Until recently, business enterprises used extrapolation techniques to create "market forecasts." We combine scientific and expert judgement to create compelling qualitative and quantitative market forecasts for planning and decision making.',
    },
    {
      title: 'Sampling for market surveys',
      description:
        'We conduct statistical sampling designs and selection of subjects and respondents that are representative of the target population. Our methodologies are mainly guided by objectives of the survey and the following constraints: financial, time and scope.',
    },
    {
      title: 'Queuing Systems for Banks, Shops, Post Office, Government Offices',
      description:
        'The cost of queueing (for service) to the customers and the service provider can be extremely expensive as an aspect of inefficiency. In the modern day of digital services, queueing has to be eliminated in favour of accessing service platforms from the comfort of your home. While we discourage systems that espouse queueing, we work hard to support you in managing labour overheads while creating a pleasurable queuing experience for customers. We design queueing models that provide optimal number of service points at any given time so that queueing time is minimised throughout the month and the day.',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Our Services | Consulting in TMT, Research & Project Management | Griffiths & Felix</title>
        <meta
          name="description"
          content="Comprehensive consulting services including TMT research & advisory, market research, project management, and specialized statistical services. PPADB recognized and Prince2 certified."
        />
      </Helmet>

      {/* Page Hero */}
      <section className="relative flex min-h-[60vh] w-full flex-col items-center justify-center overflow-hidden pt-20" style={{ backgroundColor: '#0b1001' }}>
        {/* Background Image */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <div
            style={{
              backgroundImage: 'url(https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501016/Hero_background_umzqw2.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              width: '1400px',
              height: '100%',
              borderLeft: '0.5px solid rgba(255, 255, 255, 0.2)',
              borderRight: '0.5px solid rgba(255, 255, 255, 0.2)',
            }}
          />
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px' }}>
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif font-normal text-white mb-6 leading-[1.1] tracking-tight"
              style={{ fontSize: '72px' }}
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-200 leading-relaxed max-w-2xl mx-auto mt-4"
              style={{ fontSize: '16px' }}
            >
              We are a firm of business strategists, market researchers, economists, statisticians,
              communication/IT engineers and project managers. Our stronghold has been in technology,
              media and telecom (TMT) sector and we have recently built capacity to venture into other sectors.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 flex flex-wrap gap-4 justify-center"
            >
              <div className="flex items-center space-x-2 px-4 py-2 bg-brand/20 rounded-lg border border-brand/30">
                <Award className="w-5 h-5 text-brand" />
                <span className="text-sm font-semibold text-gray-200">PPADB Recognised</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 bg-brand/20 rounded-lg border border-brand/30">
                <CheckCircle className="w-5 h-5 text-brand" />
                <span className="text-sm font-semibold text-gray-200">Prince2 Certified</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Cards */}
      <section className="bg-[#121212]" style={{ backgroundColor: 'rgba(11, 15, 3, 1)' }}>
        <ServiceCardDark
          title="Research and Advisory\nin TMT Industry"
          description="Comprehensive research and strategic advisory services tailored for the Technology, Media, and Telecommunications sector. We help organizations navigate complex regulatory environments, optimize operations, and drive growth."
          focus="Strategic insights and\nregulatory expertise"
          format="Consulting services\nand advisory"
          services={tmtServices.map((service, index) => ({
            ...service,
            icon: [BarChart3, FileText, Shield, Network, Shield, TrendingUp, FileText, Network, Target, Network][index] || BarChart3,
          }))}
          whyItMatters="The TMT sector is rapidly evolving with new technologies, regulations, and market dynamics. Our expertise helps you stay ahead of the curve, ensuring compliance while maximizing opportunities for growth and innovation."
          icon={BarChart3}
          gradientColor="rgb(146, 208, 80)"
        />

        <ServiceCardDark
          title="Market Research\nServices"
          description="Data-driven market research solutions that provide deep insights into consumer behavior, market trends, and competitive landscapes. We turn research into actionable strategies."
          focus="Consumer insights and\nmarket intelligence"
          format="Research studies and\nanalysis reports"
          services={marketResearchServices.map((service, index) => ({
            ...service,
            icon: [Users, Users, Target, TrendingUp, TrendingDown, Users, BarChart3, FileText][index] || Users,
          }))}
          whyItMatters="Understanding your market and customers is fundamental to business success. Our research methodologies provide the clarity and confidence needed to make informed decisions that drive real business outcomes."
          icon={Users}
          gradientColor="rgb(99, 102, 241)"
        />

        <ServiceCardDark
          title="Project Management"
          description="PPADB recognized and Prince2 certified project management services. We deliver projects on time, within budget, and to the highest quality standards across infrastructure and digital initiatives."
          focus="Deliver projects on time\nand within budget"
          format="Project management\nand monitoring"
          services={projectManagementServices.map((service) => ({
            ...service,
            icon: Briefcase,
          }))}
          whyItMatters="Effective project management is the difference between success and failure. With over 15 short-term projects and numerous long-term projects completed in 5 years, we bring proven methodologies and real-world experience to ensure your projects deliver value."
          icon={Briefcase}
          gradientColor="rgb(168, 85, 247)"
        />

        <ServiceCardDark
          title="Specialised Statistical\nServices"
          description="Advanced statistical analysis and forecasting services that transform data into strategic insights. From sampling design to queuing optimization, we help you make data-driven decisions."
          focus="Data-driven insights\nand optimization"
          format="Statistical analysis\nand forecasting"
          services={statisticalServices.map((service, index) => ({
            ...service,
            icon: [TrendingUp, Target, Lightbulb][index] || TrendingUp,
          }))}
          whyItMatters="In today's data-driven world, statistical expertise is essential for making informed decisions. Our scientific approach combined with expert judgment helps you forecast trends, optimize operations, and minimize inefficiencies—turning data into competitive advantage."
          icon={TrendingUp}
          gradientColor="rgb(34, 197, 94)"
        />
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Interested in our services?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 text-white/90"
          >
            Let's discuss how we can help your organization
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button
              to="/#contact"
              variant="secondary"
              className="bg-white text-brand hover:bg-gray-100"
            >
              Contact Us
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
