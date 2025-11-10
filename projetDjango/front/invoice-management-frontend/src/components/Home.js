import React from 'react';

function Home() {
  return (
    <div className="flex flex-col border-b border-gray-200 lg:border-0">
      <div className="relative">
        <div aria-hidden="true" className="absolute hidden h-full w-1/2 bg-gray-100 lg:block" />
        <div className="relative bg-gray-100 lg:bg-transparent">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:px-8">
            <div className="mx-auto max-w-2xl py-24 lg:max-w-none lg:py-64">
              <div className="lg:pr-16">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
                  Application de facturation
                </h1>
                <p className="mt-4 text-xl text-gray-600">
                 L' API offre un moyen simple et efficace de gérer vos factures. Générez, enregistrez et suivez vos factures en toute simplicité, le tout en un seul endroit.
                </p>
                
              </div>
            </div>
          </div>
        </div>
        <div className="h-48 w-full sm:h-64 lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-1/2">
        <img
        className="h-full w-full object-cover"
        src="https://images.unsplash.com/photo-1525130413817-d45c1d127c42?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1920&q=60&blend=6366F1&sat=-100&blend-mode=multiply"
        alt=""
      />
        </div>
      </div>
    </div>
  );
}

export default Home;
