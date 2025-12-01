import React from 'react';

export const FeaturesPage: React.FC = () => (
  <div className="bg-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Features</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          A better way to study
        </p>
      </div>
      <div className="mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {['AI Notes', 'Smart Quizzes (Coming Soon)', 'Flashcards', 'Timetable Planner', 'Progress Tracker', 'Pomodoro Timer'].map((feature, i) => (
                  <div key={i} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition">
                      <h3 className="text-lg font-bold text-gray-900">{feature}</h3>
                      <p className="mt-2 text-gray-500">Streamline your workflow with our advanced {feature.toLowerCase()} tools.</p>
                  </div>
              ))}
          </div>
      </div>
    </div>
  </div>
);

export const PricingPage: React.FC = () => (
  <div className="bg-gray-50 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Simple, transparent pricing
        </h2>
        <p className="mt-4 text-xl text-gray-500">
          Start for free, upgrade for power.
        </p>
      </div>
      <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0">
          {[
              { name: 'Free', price: '$0', features: ['Basic Pomodoro', 'Up to 50 Notes', 'Up to 100 Flashcards'] },
              { name: 'Pro', price: '$5/mo', features: ['Unlimited Notes', 'Unlimited Flashcards', 'Advanced Stats', 'Cloud Sync'] },
              { name: 'Premium', price: '$12/mo', features: ['Everything in Pro', 'AI Summaries', 'Team Collaboration', 'Priority Support'] }
          ].map((plan) => (
              <div key={plan.name} className="bg-white border border-gray-200 rounded-lg shadow-sm divide-y divide-gray-200 flex flex-col">
                  <div className="p-6">
                      <h2 className="text-lg leading-6 font-medium text-gray-900">{plan.name}</h2>
                      <p className="mt-4">
                          <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                      </p>
                      <button className="mt-8 block w-full bg-primary-600 border border-transparent rounded-md py-2 text-sm font-semibold text-white text-center hover:bg-primary-700">Buy {plan.name}</button>
                  </div>
                  <div className="pt-6 pb-8 px-6 flex-1">
                      <h3 className="text-xs font-medium text-gray-900 tracking-wide uppercase">What's included</h3>
                      <ul className="mt-6 space-y-4">
                          {plan.features.map((feature) => (
                              <li key={feature} className="flex space-x-3">
                                  <span className="text-green-500">✓</span>
                                  <span className="text-sm text-gray-500">{feature}</span>
                              </li>
                          ))}
                      </ul>
                  </div>
              </div>
          ))}
      </div>
    </div>
  </div>
);
