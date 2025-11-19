'use client';

import React, { useState } from 'react';
import { Check, X, Star, Zap, Shield, Crown } from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  limitations: string[];
  popular: boolean;
  icon: React.ReactNode;
  buttonText: string;
  highlight: boolean;
}

interface PricingConfig {
  title: string;
  subtitle: string;
  billingToggleLabel: string;
  monthlyLabel: string;
  yearlyLabel: string;
  yearlyDiscount: string;
  tiers: PricingTier[];
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const config: PricingConfig = {
    title: 'Choose Your Plan',
    subtitle: 'Select the perfect plan for your needs. Upgrade or downgrade at any time.',
    billingToggleLabel: 'Billing Cycle',
    monthlyLabel: 'Monthly',
    yearlyLabel: 'Yearly',
    yearlyDiscount: 'Save 20%',
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        price: 29,
        period: 'month',
        description: 'Perfect for individuals and small projects',
        features: [
          'Up to 5 projects',
          '10GB storage',
          'Basic analytics',
          'Email support',
          'Standard templates',
        ],
        limitations: ['No custom branding', 'Limited integrations'],
        popular: false,
        icon: <Zap className="w-6 h-6" />,
        buttonText: 'Get Started',
        highlight: false,
      },
      {
        id: 'professional',
        name: 'Professional',
        price: 79,
        period: 'month',
        description: 'Ideal for growing businesses and teams',
        features: [
          'Unlimited projects',
          '100GB storage',
          'Advanced analytics',
          'Priority support',
          'Premium templates',
          'Custom branding',
          'API access',
          'Team collaboration',
        ],
        limitations: [],
        popular: true,
        icon: <Star className="w-6 h-6" />,
        buttonText: 'Start Free Trial',
        highlight: true,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 199,
        period: 'month',
        description: 'For large organizations with advanced needs',
        features: [
          'Everything in Professional',
          'Unlimited storage',
          'Custom integrations',
          'Dedicated support',
          'SLA guarantee',
          'Advanced security',
          'Custom workflows',
          'White-label solution',
        ],
        limitations: [],
        popular: false,
        icon: <Crown className="w-6 h-6" />,
        buttonText: 'Contact Sales',
        highlight: false,
      },
    ],
  };

  const getPrice = (basePrice: number) => {
    return isYearly ? Math.floor(basePrice * 0.8) : basePrice;
  };

  const getPeriod = () => {
    return isYearly ? 'year' : 'month';
  };

  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-sm font-medium text-muted-foreground">
              <span data-editable="monthlyLabel">{config.monthlyLabel}</span>
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                isYearly ? 'bg-primary' : 'bg-muted'
              }`}
              role="switch"
              aria-checked={isYearly}
              aria-label={config.billingToggleLabel}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                <span data-editable="yearlyLabel">{config.yearlyLabel}</span>
              </span>
              {isYearly && (
                <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                  <span data-editable="yearlyDiscount">{config.yearlyDiscount}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {config.tiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-xl ${
                tier.highlight
                  ? 'border-primary bg-card shadow-lg scale-105'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-8">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${
                    tier.highlight
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {tier.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  <span data-editable={`tier${index}Name`}>{tier.name}</span>
                </h3>
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`tier${index}Description`}>{tier.description}</span>
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      ${getPrice(tier.price)}
                    </span>
                    <span className="text-muted-foreground">/{getPeriod()}</span>
                  </div>
                  {isYearly && (
                    <div className="text-sm text-muted-foreground mt-1">
                      <span className="line-through">
                        ${tier.price}/{tier.period}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      <span data-editable={`tier${index}Feature${featureIndex}`}>{feature}</span>
                    </span>
                  </div>
                ))}

                {tier.limitations.map((limitation, limitIndex) => (
                  <div key={limitIndex} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      <span data-editable={`tier${index}Limitation${limitIndex}`}>
                        {limitation}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                  tier.highlight
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border'
                }`}
              >
                <span data-editable={`tier${index}ButtonText`}>{tier.buttonText}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              <span data-editable="bottomCtaTitle">30-Day Money-Back Guarantee</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              <span data-editable="bottomCtaDescription">
                Try any plan risk-free for 30 days. If you're not completely satisfied, we'll refund
                your money, no questions asked.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                <span data-editable="bottomCtaPrimary">Start Free Trial</span>
              </button>
              <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-xl font-semibold hover:bg-secondary/80 transition-colors border border-border">
                <span data-editable="bottomCtaSecondary">Contact Sales</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
