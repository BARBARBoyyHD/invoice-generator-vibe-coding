import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, FileText, Users, BarChart3, Shield, Zap, ArrowRight, Mail } from 'lucide-react'

const features = [
  {
    name: 'Invoice Management',
    description: 'Create, edit, and manage professional invoices in minutes.',
    icon: FileText,
  },
  {
    name: 'Client Database',
    description: 'Store and manage all your client information in one place.',
    icon: Users,
  },
  {
    name: 'Analytics Dashboard',
    description: 'Track revenue, payments, and business growth with real-time insights.',
    icon: BarChart3,
  },
  {
    name: 'Bank-Grade Security',
    description: 'Your data is protected with enterprise-level encryption and security.',
    icon: Shield,
  },
  {
    name: 'Lightning Fast',
    description: 'Built on Next.js for blazing-fast performance and smooth UX.',
    icon: Zap,
  },
  {
    name: 'PDF & CSV Export',
    description: 'Export invoices as PDF and transactions as CSV with one click.',
    icon: FileText,
  },
]

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for trying out the platform',
    features: [
      'Up to 5 invoices per month',
      '3 clients',
      'Basic analytics',
      'PDF export',
      'Email support',
    ],
    cta: 'Get Started',
    href: '/signup',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'For freelancers and solopreneurs',
    features: [
      'Unlimited invoices',
      'Unlimited clients',
      'Advanced analytics',
      'PDF & CSV export',
      'Payment tracking',
      'Priority email support',
      'Custom branding',
    ],
    cta: 'Start Free Trial',
    href: '/signup?plan=pro',
    popular: true,
  },
  {
    name: 'Business',
    price: '$99',
    description: 'For growing small businesses',
    features: [
      'Everything in Pro',
      'Multi-user access (up to 5)',
      'API access',
      'Advanced reporting',
      'White-label option',
      'Priority support',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    href: '/signup?plan=business',
    popular: false,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black">
      {/* Navigation */}
      <nav className="border-b border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg" />
              <span className="text-xl font-bold text-white">Invoice App</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Professional Invoicing{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                Made Simple
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">
              Create and manage invoices effortlessly. Track payments, manage clients, 
              and grow your freelance business with our all-in-one invoice management platform.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/signup">
                <Button size="lg" className="px-8">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features" className="text-sm font-semibold leading-6 text-white">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-400">Features</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything you need to manage your business
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Powerful tools to help you create invoices, track payments, and grow your business.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col items-start">
                  <div className="rounded-lg bg-gray-800 p-3 ring-1 ring-gray-700">
                    <feature.icon className="h-6 w-6 text-blue-400" aria-hidden="true" />
                  </div>
                  <dt className="mt-4 font-semibold text-white">
                    <h3 className="text-lg leading-7">{feature.name}</h3>
                  </dt>
                  <dd className="mt-2 leading-7 text-gray-300">
                    <p>{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 sm:py-32 bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-400">How It Works</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get started in minutes
            </p>
          </div>
          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div className="relative">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white text-2xl font-bold">
                  1
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">Create Account</h3>
                <p className="mt-2 text-base text-gray-300">
                  Sign up for free in less than a minute. No credit card required.
                </p>
              </div>
              <div className="relative">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white text-2xl font-bold">
                  2
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">Add Your Clients</h3>
                <p className="mt-2 text-base text-gray-300">
                  Store client information for quick invoice generation.
                </p>
              </div>
              <div className="relative">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white text-2xl font-bold">
                  3
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">Create Invoices</h3>
                <p className="mt-2 text-base text-gray-300">
                  Generate professional invoices and send them to your clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-400">Pricing</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simple, transparent pricing
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Choose the plan that&apos;s right for your business.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none sm:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col ${
                  plan.popular
                    ? 'border-blue-500 ring-2 ring-blue-500'
                    : 'border-gray-700'
                }`}
              >
                <CardHeader>
                  <CardTitle className="text-white">{plan.name}</CardTitle>
                  <CardDescription className="text-gray-400">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.price !== '$0' && (
                      <span className="text-gray-400">/month</span>
                    )}
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="h-5 w-5 text-blue-400 mr-2 shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href={plan.href} className="w-full">
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-gray-800 hover:bg-gray-700'
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden bg-gray-800 px-6 py-24 shadow-2xl rounded-3xl sm:px-24 xl:py-32">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to get started?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
                Join thousands of freelancers and small business owners who trust 
                Invoice App for their invoicing needs.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link href="/signup">
                  <Button size="lg" className="px-8">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href="mailto:support@invoiceapp.com" className="text-sm font-semibold leading-6 text-white flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Contact Sales
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg" />
              <span className="text-lg font-bold text-white">Invoice App</span>
            </div>
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Invoice Generator App. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/terms" className="text-sm text-gray-400 hover:text-white">
                Terms
              </Link>
              <Link href="/privacy" className="text-sm text-gray-400 hover:text-white">
                Privacy
              </Link>
              <Link href="/contact" className="text-sm text-gray-400 hover:text-white">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
