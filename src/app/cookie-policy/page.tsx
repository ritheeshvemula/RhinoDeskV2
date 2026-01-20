
import {
  Card,
  CardContent,
} from '@/components/ui/card';

export default function CookiePolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Cookie Policy
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <Card>
        <CardContent className="p-6 md:p-8">
          <div className="prose prose-lg max-w-none space-y-6">
            <p>
              This Cookie Policy explains what cookies are and how we use them on the
              RhinoDesk website (the &quot;Service&quot;). You should read this policy so you
              can understand what type of cookies we use, the information we
              collect using cookies and how that information is used.
            </p>

            <h2><strong>What are cookies?</strong></h2>
            <p>
              Cookies are small text files that are placed on your computer or mobile
              device by websites that you visit. They are widely used in order to
              make websites work, or work more efficiently, as well as to provide
              information to the owners of the site. Cookies help us remember your preferences and improve your browsing experience.
            </p>

            <h2><strong>How do we use cookies?</strong></h2>
            <p>
              We use cookies for a variety of reasons detailed below. Unfortunately,
              in most cases, there are no industry standard options for disabling
              cookies without completely disabling the functionality and features
              they add to this site. It is recommended that you leave on all cookies
              if you are not sure whether you need them or not in case they are used
              to provide a service that you use.
            </p>

            <h2><strong>Types of Cookies We Use</strong></h2>
            <p>We use the following types of cookies:</p>
            <ul className="space-y-4">
              <li>
                <strong>Essential Cookies:</strong> These cookies are necessary for
                the website to function and cannot be switched off in our systems.
                They are usually only set in response to actions made by you which
                amount to a request for services, such as setting your privacy
                preferences, logging in or filling in forms.
              </li>
              <li>
                <strong>Analytics Cookies:</strong> These cookies allow us to count
                visits and traffic sources so we can measure and improve the
                performance of our site. They help us to know which pages are the
                most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous.
              </li>
              <li>
                <strong>Functionality Cookies:</strong> These cookies enable the
                website to provide enhanced functionality and personalisation. They
                may be set by us or by third party providers whose services we have
                added to our pages.
              </li>
               <li>
                <strong>Authentication Cookies:</strong> We use these cookies to identify you when you log in to our administrative portal, ensuring a secure and seamless experience.
              </li>
            </ul>

            <h2><strong>Your Choices Regarding Cookies</strong></h2>
            <p>
              If you'd like to delete cookies or instruct your web browser to delete
              or refuse cookies, you can usually do this through your browser settings. Please visit the help pages of your web browser for instructions.
            </p>
            <p>
              Please note, however, that if you delete cookies or refuse to accept
              them, you might not be able to use all of the features we offer, you
              may not be able to store your preferences, and some of our pages
              might not display properly.
            </p>
            
            <h2><strong>Contact Us</strong></h2>
            <p>
              If you have any questions about our use of cookies, please contact us:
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
