
import {
  Card,
  CardContent,
} from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
       <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Privacy Policy
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <Card>
        <CardContent className="p-6 md:p-8">
           <div className="prose prose-lg max-w-none space-y-6">
              <p>
                RhinoDesk (&quot;us&quot;, &quot;we&quot;, or &quot;our&quot;) operates the RhinoDesk website (the
                &quot;Service&quot;). This page informs you of our policies regarding the
                collection, use, and disclosure of personal data when you use our
                Service and the choices you have associated with that data.
              </p>

              <h2><strong>Information Collection and Use</strong></h2>
              <p>
                We collect several different types of information for various purposes
                to provide and improve our Service to you.
              </p>

              <h3><strong>Types of Data Collected</strong></h3>
              
              <h4><strong>Personal Data</strong></h4>
              <p>
                While using our Service, such as when you request a quote or contact us, we may ask you to provide us with certain
                personally identifiable information that can be used to contact or
                identify you (&quot;Personal Data&quot;). Personally identifiable information
                may include, but is not limited to:
              </p>
              <ul className="space-y-2">
                <li><strong>Email address</strong></li>
                <li><strong>First name and last name</strong></li>
                <li><strong>Phone number</strong></li>
                <li><strong>Company Name</strong></li>
              </ul>

              <h4><strong>Usage Data</strong></h4>
              <p>
                We may also collect information on how the Service is accessed and
                used (&quot;Usage Data&quot;). This Usage Data may include information such as
                your computer&apos;s Internet Protocol address (e.g. IP address), browser
                type, browser version, the pages of our Service that you visit, the
                time and date of your visit, the time spent on those pages, unique
                device identifiers and other diagnostic data.
              </p>

              <h2><strong>Use of Data</strong></h2>
              <p>RhinoDesk uses the collected data for various purposes:</p>
              <ul className="space-y-2">
                <li>To provide and maintain our Service</li>
                <li>To respond to your inquiries, such as quote requests</li>
                <li>To notify you about changes to our Service</li>
                <li>
                  To allow you to participate in interactive features of our Service
                  when you choose to do so
                </li>
                <li>To provide customer support</li>
                <li>
                  To gather analysis or valuable information so that we can improve
                  our Service
                </li>
                <li>To monitor the usage of our Service</li>
                <li>To detect, prevent and address technical issues</li>
              </ul>

              <h2><strong>Security of Data</strong></h2>
              <p>
                The security of your data is important to us, but remember that no
                method of transmission over the Internet, or method of electronic
                storage is 100% secure. While we strive to use commercially acceptable
                means to protect your Personal Data, we cannot guarantee its absolute
                security.
              </p>

              <h2><strong>Changes to This Privacy Policy</strong></h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify
                you of any changes by posting the new Privacy Policy on this page. We will let you know via email and/or a prominent notice on our Service, prior to the change becoming effective and update the &quot;last updated&quot; date at the top of this Privacy Policy.
              </p>

              <h2><strong>Contact Us</strong></h2>
              <p>
                If you have any questions about this Privacy Policy, please contact
                us:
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
