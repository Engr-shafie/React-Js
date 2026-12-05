import React from 'react';
import { Link } from 'react-router-dom';
import { recipes } from './recipesData';

const RecipesList = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Recipes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/recipes/${recipe.id}`}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between border border-gray-100"
          >
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">
                {recipe.title}
              </h2>
              <p className="text-sm text-gray-500 mb-5 leading-relaxed">
                {recipe.description}
              </p>
            </div>

            <div>
              <span className="inline-block bg-rose-50 text-rose-600 text-xs font-medium px-3 py-1 rounded-md">
                {recipe.category}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecipesList;