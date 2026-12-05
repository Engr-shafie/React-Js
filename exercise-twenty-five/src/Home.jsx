import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Welcome to Recipe Book
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Discover delicious homemade meals, explore recipes by category, or manage your saved dishes in your personal dashboard.
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/recipes"
          className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">All Recipes</h2>
            <p className="text-sm text-gray-600 mb-4">
              Browse our complete collection of tested and tasty recipes.
            </p>
          </div>
          <span className="text-sm font-semibold text-rose-600">
            Explore Recipes →
          </span>
        </Link>

        <Link
          to="/categories"
          className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Categories</h2>
            <p className="text-sm text-gray-600 mb-4">
              Filter meals by Breakfast, Lunch, Dinner, or Desserts.
            </p>
          </div>
          <span className="text-sm font-semibold text-rose-600">
            Browse Categories →
          </span>
        </Link>

        <Link
          to="/dashboard"
          className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Chef Dashboard</h2>
            <p className="text-sm text-gray-600 mb-4">
              Access your protected chef area (requires login).
            </p>
          </div>
          <span className="text-sm font-semibold text-rose-600">
            Go to Dashboard →
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Home;