
import {
  Card,
  CardContent,
} from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Terms of Service
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
           Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <Card>
        <CardContent className="p-6 md:p-8">
          <div className="prose prose-lg max-w-none space-y-6">
            <p>
              Please read these Terms of Service (&quot;Terms&quot;, &quot;Terms of Service&quot;)
              carefully before using the RhinoDesk website (the &quot;Service&quot;) operated
              by RhinoDesk (&quot;us&quot;, &quot;we&quot;, or &quot;our&quot;).
            </p>

            <p>
              Your access to and use of the Service is conditioned upon your
              acceptance of and compliance with these Terms. These Terms apply to
              all visitors, users, and others who wish to access or use the Service. By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
            </p>

            <h2><strong>1. Use of The Service</strong></h2>
            <p>
              You agree to use the Service only for lawful purposes and in a way that
              does not infringe the rights of, restrict or inhibit anyone else&apos;s use
              and enjoyment of the Service. Prohibited behavior includes harassing or
              causing distress or inconvenience to any other user, transmitting obscene
              or offensive content, or disrupting the normal flow of dialogue within
              our Service.
            </p>

            <h2><strong>2. Intellectual Property</strong></h2>
            <p>
              The Service and its original content, features, and functionality are
              and will remain the exclusive property of RhinoDesk and its licensors.
              The Service is protected by copyright, trademark, and other laws of
              both India and foreign countries. Our trademarks and trade dress may
              not be used in connection with any product or service without the
              prior written consent of RhinoDesk.
            </p>

            <h2><strong>3. Links To Other Web Sites</strong></h2>
            <p>
              Our Service may contain links to third-party web sites or services
              that are not owned or controlled by RhinoDesk. RhinoDesk has no control
              over, and assumes no responsibility for the content, privacy policies,
              or practices of any third-party web sites or services. You further
              acknowledge and agree that RhinoDesk shall not be responsible or liable,
              directly or indirectly, for any damage or loss caused or alleged to be
              caused by or in connection with use of or reliance on any such content,
              goods or services available on or through any such web sites or services.
            </p>
            
            <h2><strong>4. Disclaimer of Warranty</strong></h2>
            <p>
              Your use of the Service is at your sole risk. The Service is provided
              on an <strong>&quot;AS IS&quot;</strong> and <strong>&quot;AS AVAILABLE&quot;</strong> basis. The Service is provided
              without warranties of any kind, whether express or implied, including,
              but not limited to, implied warranties of merchantability, fitness for
              a particular purpose, non-infringement or course of performance.
            </p>
            
            <h2><strong>5. Limitation of Liability</strong></h2>
             <p>
              In no event shall RhinoDesk, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>

            <h2><strong>6. Governing Law</strong></h2>
            <p>
              These Terms shall be governed and construed in accordance with the
              laws of Telangana, India, without regard to its conflict of law
              provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
            </p>

            <h2><strong>7. Changes to Terms</strong></h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace
              these Terms at any time. If a revision is material we will provide at
              least <strong>30 days&apos; notice</strong> prior to any new terms taking effect. What
              constitutes a material change will be determined at our sole discretion.
            </p>

            <h2><strong>Contact Us</strong></h2>
            <p>
              If you have any questions about these Terms, please contact us:
            </p>
            <ul className="space-y-2">
              <li>By email: <strong>team@rhinodeskfurniture.com</strong></li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
