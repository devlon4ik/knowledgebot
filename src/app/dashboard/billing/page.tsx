'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { plans, mockSubscription } from '@/lib/mock-data';
import { Check, CreditCard, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BillingPage() {
  const { user } = useAuth();
  const [billingAnnual, setBillingAnnual] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const currentPlan = plans.find((p) => p.id === mockSubscription.plan_id)!;

  const handleUpgrade = (planId: string) => {
    setSelectedPlan(planId);
    setShowUpgradeModal(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
        <p className="text-gray-600 mt-1">
          Manage your subscription and usage.
        </p>
      </div>

      {/* Current Plan */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Current plan</h2>
            <p className="text-sm text-gray-600 mt-1">
              You are on the <span className="font-medium text-red-600">{currentPlan.name}</span> plan
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">
              ${billingAnnual ? currentPlan.annualPrice : currentPlan.price}
            </p>
            <p className="text-sm text-gray-500">/{billingAnnual ? 'year' : 'month'}</p>
          </div>
        </div>

        {/* Usage */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Chatbots</p>
            <p className="text-2xl font-bold text-gray-900">1 <span className="text-sm font-normal text-gray-500">/ {currentPlan.features.chatbots}</span></p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }} />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Documents</p>
            <p className="text-2xl font-bold text-gray-900">4 <span className="text-sm font-normal text-gray-500">/ {currentPlan.features.documents}</span></p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }} />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Messages</p>
            <p className="text-2xl font-bold text-gray-900">47 <span className="text-sm font-normal text-gray-500">/ {currentPlan.features.messages}</span></p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '47%' }} />
            </div>
          </div>
        </div>

        {mockSubscription.plan_id === 'free' && (
          <button
            onClick={() => handleUpgrade('pro')}
            className="w-full py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            Upgrade to Pro
          </button>
        )}
      </div>

      {/* Billing Cycle Toggle */}
      <div className="flex items-center justify-center space-x-4">
        <span className={`text-sm ${!billingAnnual ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>Monthly</span>
        <button
          onClick={() => setBillingAnnual(!billingAnnual)}
          className={cn(
            'relative w-14 h-7 rounded-full transition-colors',
            billingAnnual ? 'bg-red-600' : 'bg-gray-300'
          )}
        >
          <div
            className={cn(
              'absolute top-1 w-5 h-5 bg-white rounded-full transition-transform',
              billingAnnual ? 'left-8' : 'left-1'
            )}
          />
        </button>
        <span className={`text-sm ${billingAnnual ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
          Annual <span className="text-green-600 text-xs font-medium">(Save 20%)</span>
        </span>
      </div>

      {/* Available Plans */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              'bg-white rounded-xl border-2 p-6',
              plan.id === mockSubscription.plan_id
                ? 'border-red-600'
                : 'border-gray-200'
            )}
          >
            {plan.id === mockSubscription.plan_id && (
              <div className="text-xs font-medium text-red-600 mb-2">Current plan</div>
            )}
            <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
            <div className="mt-4">
              <span className="text-4xl font-bold text-gray-900">
                ${billingAnnual ? plan.annualPrice : plan.price}
              </span>
              <span className="text-gray-600">/{billingAnnual ? 'year' : 'month'}</span>
            </div>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700">{plan.features.chatbots} chatbots</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700">
                  {plan.features.documents === 'unlimited' ? 'Unlimited' : plan.features.documents} documents
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700">{plan.features.messages.toLocaleString()} messages/month</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700">
                  {plan.features.branding ? 'With' : 'No'} KnowledgeBot branding
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700 capitalize">{plan.features.customization} customization</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-700 capitalize">{plan.features.support} support</span>
              </li>
            </ul>
            {plan.id !== mockSubscription.plan_id && (
              <button
                onClick={() => handleUpgrade(plan.id)}
                className={cn(
                  'mt-6 w-full py-3 rounded-lg font-medium transition-colors',
                  plan.id === 'free'
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-red-600 text-white hover:bg-red-700'
                )}
              >
                {plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Payment method</h2>
          <button className="text-sm font-medium text-red-600 hover:text-red-700">
            Update
          </button>
        </div>
        <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
          <CreditCard className="h-8 w-8 text-gray-400" />
          <div>
            <p className="font-medium text-gray-900">No payment method</p>
            <p className="text-sm text-gray-500">Add a payment method to upgrade</p>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Billing history</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-900">Free Plan</p>
              <p className="text-sm text-gray-500">Monthly subscription</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">$0.00</p>
              <p className="text-sm text-gray-500">Paid</p>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-6 w-6 text-yellow-500" />
                <h2 className="text-xl font-bold text-gray-900">Demo Mode</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                This is a demo application. In production, this would open a Stripe checkout page to complete your upgrade.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm font-medium text-gray-900 mb-2">Plan details:</p>
                <p className="text-sm text-gray-600">
                  Upgrade to <span className="font-medium">{plans.find(p => p.id === selectedPlan)?.name}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Price: <span className="font-medium">${billingAnnual ? plans.find(p => p.id === selectedPlan)?.annualPrice : plans.find(p => p.id === selectedPlan)?.price}</span>/{billingAnnual ? 'year' : 'month'}
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Upgrade successful! (Demo)');
                  setShowUpgradeModal(false);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Confirm upgrade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
