import Button from "@/components/Button";

export default function BackgroundBoxesDemo() {
  return (
    <div className="w-full bg-gray-50 border-t border-b border-dotted border-gray-300" style={{ paddingTop: '0px', paddingBottom: '0px', paddingLeft: '0px', paddingRight: '0px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-[13fr_7fr] gap-12 items-center" style={{ marginTop: '24px', marginBottom: '24px', rowGap: '24px' }}>
        {/* Left Column - CTA */}
        <div className="space-y-6" style={{ paddingLeft: '24px', paddingRight: '24px', marginTop: '0px', marginBottom: '0px', height: 'fit-content', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '0px', paddingBottom: '0px', width: '100%' }}>
          <h2 className="font-serif font-medium text-gray-900 leading-tight" style={{ fontSize: '36px', width: '100%' }}>
            Ready to transform your business with expert consulting? <strong className="font-serif italic text-green-600" style={{ fontWeight: '500', fontFamily: '"Instrument Serif"' }}>Get in touch</strong>
          </h2>
          <p className="text-gray-600 leading-relaxed" style={{ fontSize: '16px', paddingBottom: '24px', marginTop: '0px', paddingTop: '24px', width: '100%' }}>
            We've helped hundreds of <strong className="text-blue-600">organizations and leaders</strong> navigate complex challenges with strategic advisory, research, and project management solutions across TMT, government, and beyond.
          </p>
          <div style={{ width: 'fit-content', marginTop: '0px', marginBottom: '0px', height: 'fit-content', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', verticalAlign: 'middle' }}>
            <Button to="/#contact" variant="primary" className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 rounded-none" style={{ height: 'fit-content', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', verticalAlign: 'middle', paddingTop: '8px', paddingBottom: '8px', borderRadius: '0px' }}>
              Talk to us
            </Button>
          </div>
        </div>

        {/* Right Column - Testimonial */}
        <div className="space-y-4" style={{ paddingRight: '32px', marginLeft: '24px', marginRight: '24px', height: '100%' }}>
          <p className="text-gray-700 leading-relaxed" style={{ fontSize: '16px' }}>
            "Griffiths & Felix provided exceptional strategic advisory that transformed our approach to market research. Their expertise in the TMT sector and deep understanding of regulatory environments helped us make critical decisions with confidence. I can't recommend them enough."
          </p>
          <div>
            <p className="font-semibold text-gray-900">Sarah Mbeki</p>
            <p className="text-sm text-gray-600">Director of Strategy - Telecom Solutions Ltd.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
